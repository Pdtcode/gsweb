import crypto from "crypto";

import { Prisma, type PrismaClient } from "@/lib/generated/prisma";
import { chooseDiscount, DiscountNotApplicable, type PosDiscount } from "@/lib/pos/discounts";
import { posLog, posLogError } from "@/lib/pos/log";
import { matchPayment, type PaymentCandidate } from "@/lib/pos/payment-match";
import { priceSale, toCents } from "@/lib/pos/pricing";
import { InsufficientStockError, purgeExpiredHolds, reserveStock } from "@/lib/pos/stock-holds";

/**
 * POS sales paid in the Stripe Dashboard app (docs/pos-plan.md, "Interim card
 * payments"):
 *
 *   1. createStripeAppSale  PENDING order + stock holds; staff charge the total
 *                           in the Stripe app
 *   2. markStripeAppSalePaid finds that payment, links it, takes the stock and
 *                           releases the holds, then sends the client their share
 *   or cancelSale           releases the holds
 *   3. refundStripeAppSale  takes back the client's share, refunds the card and
 *                           puts the items back in stock
 */
export const STRIPE_APP_HOLD_MINUTES = 20;
// How far before the sale started to look for its payment
const PAYMENT_LOOKBACK_MINUTES = 5;
const MAX_LINES = 50;
export const WALK_IN_EMAIL = "walkin@pos.local";

export type PosErrorCode =
  | "bad_request"
  | "cash_failed"
  | "invite_invalid"
  | "passkey_failed"
  | "passkey_unknown"
  | "unknown_item"
  | "unpriced_item"
  | "insufficient_stock"
  | "sale_not_found"
  | "cancelled"
  | "already_paid"
  | "invalid_choice"
  | "payment_taken"
  | "not_paid"
  | "refund_failed"
  | "checkout_failed"
  | "reader_unavailable"
  | "reader_busy"
  | "reader_failed"
  | "receipt_failed"
  | "stock_changed"
  | "discount_not_applicable"
  | "product_not_found"
  | "product_exists"
  | "product_failed";

const STATUS: Record<PosErrorCode, number> = {
  bad_request: 400,
  cash_failed: 502,
  invite_invalid: 410,
  passkey_failed: 400,
  passkey_unknown: 401,
  unknown_item: 400,
  unpriced_item: 400,
  insufficient_stock: 409,
  sale_not_found: 404,
  cancelled: 409,
  already_paid: 409,
  invalid_choice: 409,
  payment_taken: 409,
  not_paid: 409,
  refund_failed: 502,
  checkout_failed: 502,
  reader_unavailable: 409,
  reader_busy: 409,
  reader_failed: 502,
  receipt_failed: 502,
  stock_changed: 409,
  discount_not_applicable: 409,
  product_not_found: 404,
  product_exists: 409,
  product_failed: 502,
};

export class PosSaleError extends Error {
  readonly status: number;

  constructor(
    readonly code: PosErrorCode,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.status = STATUS[code];
  }
}

export interface PaymentGateway {
  /** Payments on the platform account created at or after `since` */
  listRecent(since: Date): Promise<PaymentCandidate[]>;
  /** Sends the client their share of a charge. Must be idempotent per order. */
  transfer(args: {
    amountCents: number;
    destination: string;
    sourceTransaction: string;
    orderId: string;
    orderNumber: string;
  }): Promise<{ id: string }>;
  /** Refunds the whole payment. Must be idempotent per order. */
  refund(args: { paymentIntentId: string; orderId: string; orderNumber: string }): Promise<{ id: string }>;
  /** Takes back whatever is left of every transfer made for this order. Idempotent. */
  reverseTransfers(args: { orderId: string; orderNumber: string }): Promise<{ reversalIds: string[] }>;
}

interface Clock {
  now?: () => Date;
}

// ---------------------------------------------------------------------------
// Start a sale
// ---------------------------------------------------------------------------

export interface SaleInput {
  lines: Array<{ variantId: string; quantity: number }>;
  /** Name of the person signed in to the POS; shown in History and on the order */
  soldBy?: string | null;
  /** A "pick" discount staff chose at the till; automatic ones apply by themselves */
  discountId?: string | null;
}

export interface CreateSaleDeps extends Clock {
  db: PrismaClient;
  /** Current Sanity price in dollars per product slug; unpriced products left out */
  getPrices: (slugs: string[]) => Promise<Map<string, number>>;
  /** The POS discounts (lib/pos/discounts.ts); none if left out */
  getDiscounts?: () => Promise<PosDiscount[]>;
  connectedAccountId?: string;
}

export type PosPaymentMethod = "stripe_app" | "qr" | "reader" | "cash";

/** Starts a sale to be charged in the Stripe Dashboard app. */
export function createStripeAppSale(deps: CreateSaleDeps, input: SaleInput) {
  return createPosSale(deps, input, { paymentMethod: "stripe_app", holdMinutes: STRIPE_APP_HOLD_MINUTES });
}

/** A PENDING POS order priced on the server, with its stock held for `holdMinutes`. */
/**
 * Prices a sale at the till, as createPosSale will charge it, without saving
 * anything: items for sale, Sanity prices, the discount and the fee. Also used
 * for the reader's review screen.
 */
export async function quotePosSale(deps: CreateSaleDeps, input: SaleInput, { serviceFee = true }: { serviceFee?: boolean } = {}) {
  const now = (deps.now ?? (() => new Date()))();
  const lines = normalizeLines(input);
  // Independent lookups start together; discounts are only awaited once the items are priced
  const discountsLookup = deps.getDiscounts ? deps.getDiscounts() : Promise.resolve([]);

  discountsLookup.catch(() => {}); // awaited below; this only stops an early sale error leaving it unhandled

  const variants = await deps.db.productVariant.findMany({
    where: { id: { in: lines.map((line) => line.variantId) } },
    include: {
      Product: {
        select: {
          id: true,
          slug: true,
          name: true,
          isActive: true,
          // Removed in the POS Admin (lib/pos/products.ts): not for sale at the till
          ProductArchive: { where: { restoredAt: null }, select: { id: true } },
        },
      },
    },
  });
  const byId = new Map(variants.map((v) => [v.id, v]));
  const forSale = (product: { isActive: boolean; ProductArchive: unknown[] } | undefined) =>
    Boolean(product?.isActive && product.ProductArchive.length === 0);
  const unknown = lines.filter((line) => !forSale(byId.get(line.variantId)?.Product));

  if (unknown.length > 0) {
    throw new PosSaleError("unknown_item", "An item in this sale is no longer for sale", {
      variantIds: unknown.map((line) => line.variantId),
    });
  }

  const prices = await deps.getPrices([...new Set(variants.map((v) => v.Product.slug))]);
  const priced = lines.map((line) => {
    const variant = byId.get(line.variantId)!;
    const price = prices.get(variant.Product.slug);

    if (price === undefined) {
      throw new PosSaleError("unpriced_item", `${variant.Product.name} has no price set in the Studio`);
    }

    return { ...line, variant, unitPriceCents: toCents(price) };
  });

  let discount;

  try {
    discount = chooseDiscount(
      await discountsLookup,
      priced.map((line) => ({ slug: line.variant.Product.slug, unitPriceCents: line.unitPriceCents, quantity: line.quantity })),
      now,
      input.discountId,
    );
  } catch (error) {
    if (error instanceof DiscountNotApplicable) throw new PosSaleError("discount_not_applicable", error.message);
    throw error;
  }

  const price = priceSale(priced, discount?.amountCents ?? 0, { serviceFee });

  return { now, lines, priced, discount, price };
}

export async function createPosSale(
  deps: CreateSaleDeps,
  input: SaleInput,
  { paymentMethod, holdMinutes }: { paymentMethod: PosPaymentMethod; holdMinutes: number },
) {
  const { now, lines, priced, discount, price } = await quotePosSale(deps, input, { serviceFee: paymentMethod !== "cash" });
  const byId = new Map(priced.map((line) => [line.variant.id, line.variant]));
  const holdExpiresAt = new Date(now.getTime() + holdMinutes * 60_000);
  const [userId] = await Promise.all([walkInUserId(deps.db), purgeExpiredHolds(deps.db, now)]);

  try {
    const order = await deps.db.$transaction(
      async (tx) => {
        const created = await tx.order.create({
          data: {
            orderNumber: posOrderNumber(now),
            createdAt: now,
            userId,
            status: "PENDING",
            channel: "pos",
            paymentMethod,
            posSoldBy: input.soldBy?.trim() || null,
            deliveryMethod: "inperson",
            total: price.totalCents / 100,
            platformFeeAmount: price.serviceFeeCents / 100,
            // A POS discount is stored like the web's automatic Spend & Save discount
            campaignDiscount: discount ? discount.amountCents / 100 : null,
            campaignName: discount?.name ?? null,
            connectedAccountId: deps.connectedAccountId ?? null,
            OrderItem: {
              create: priced.map((line) => ({
                productId: line.variant.Product.id,
                variantId: line.variant.id,
                sku: line.variant.sku,
                quantity: line.quantity,
                price: line.unitPriceCents / 100,
              })),
            },
          },
        });

        await reserveStock(tx, { orderId: created.id, lines, expiresAt: holdExpiresAt, now });

        return created;
      },
      { timeout: 15_000 },
    );

    posLog("sale.started", {
      order: order.orderNumber,
      method: paymentMethod,
      total: price.totalCents / 100,
      items: lines.reduce((sum, line) => sum + line.quantity, 0),
      discount: discount?.name,
      by: order.posSoldBy,
      hold: `${holdMinutes}m`,
    });

    return {
      orderId: order.id,
      orderNumber: order.orderNumber,
      soldBy: order.posSoldBy,
      discountName: discount?.name ?? null,
      ...price,
      holdExpiresAt,
    };
  } catch (error) {
    if (error instanceof InsufficientStockError) {
      posLog("sale.refused", { method: paymentMethod, reason: "out of stock", by: input.soldBy?.trim() });
      throw new PosSaleError(
        "insufficient_stock",
        "Not enough stock: someone else may be selling the same item",
        error.shortages.map((s) => ({ ...s, sku: byId.get(s.variantId)?.sku, name: byId.get(s.variantId)?.Product.name })),
      );
    }
    throw error;
  }
}

function normalizeLines(input: SaleInput) {
  if (!input || !Array.isArray(input.lines) || input.lines.length === 0 || input.lines.length > MAX_LINES) {
    throw new PosSaleError("bad_request", "A sale needs between 1 and 50 items");
  }

  const merged = new Map<string, number>();

  for (const line of input.lines) {
    if (typeof line?.variantId !== "string" || !line.variantId) {
      throw new PosSaleError("bad_request", "Every item needs a variant");
    }
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 999) {
      throw new PosSaleError("bad_request", "Every item needs a whole quantity of at least 1");
    }
    merged.set(line.variantId, (merged.get(line.variantId) ?? 0) + line.quantity);
  }

  return [...merged].map(([variantId, quantity]) => ({ variantId, quantity }));
}

// Walk-in sales have no customer email; Order.userId is required, so they share
// one User. Inserted with ON CONFLICT so two first sales at once can't collide.
async function walkInUserId(db: PrismaClient): Promise<string> {
  await db.$executeRaw`
    INSERT INTO "User" (id, email, name, "createdAt", "updatedAt")
    VALUES (${crypto.randomUUID()}, ${WALK_IN_EMAIL}, 'Walk-in (POS)', NOW(), NOW())
    ON CONFLICT (email) DO NOTHING`;

  return (await db.user.findUniqueOrThrow({ where: { email: WALK_IN_EMAIL }, select: { id: true } })).id;
}

function posOrderNumber(now: Date) {
  const day = now.toISOString().slice(2, 10).replace(/-/g, "");

  return `POS-${day}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

// ---------------------------------------------------------------------------
// Read / list / cancel
// ---------------------------------------------------------------------------

const SALE_INCLUDE = {
  OrderItem: { include: { Product: { select: { name: true } }, ProductVariant: { select: { size: true, color: true } } } },
  StockHold: { select: { expiresAt: true } },
} satisfies Prisma.OrderInclude;

type SaleRow = Prisma.OrderGetPayload<{ include: typeof SALE_INCLUDE }>;

export async function getSale(db: PrismaClient, orderId: string) {
  const order = await db.order.findFirst({ where: { id: orderId, channel: "pos" }, include: SALE_INCLUDE });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");

  return toSaleView(order);
}

/** The History screen's status filter. */
export type PosSaleStatusFilter = "paid" | "unpaid" | "cancelled" | "refunded" | "all";

const STATUS_FILTERS: Record<PosSaleStatusFilter, Prisma.OrderWhereInput> = {
  paid: { status: { notIn: ["PENDING", "CANCELLED"] }, refundedAt: null },
  unpaid: { status: "PENDING" },
  cancelled: { status: "CANCELLED", refundedAt: null },
  refunded: { refundedAt: { not: null } },
  all: {},
};
const PAYMENT_METHODS = new Set<string>(["reader", "qr", "cash", "stripe_app"]);

/**
 * POS history, newest first. Filters (each optional; unknown values are ignored
 * rather than hiding everything): status, how it was paid, who sold it, since when.
 */
export async function listPosSales(
  db: PrismaClient,
  {
    limit = 50,
    soldBy,
    status,
    paymentMethod,
    since,
  }: {
    limit?: number;
    soldBy?: string | null;
    status?: PosSaleStatusFilter | null;
    paymentMethod?: PosPaymentMethod | null;
    since?: Date | null;
  } = {},
) {
  const orders = await db.order.findMany({
    where: {
      channel: "pos",
      ...(soldBy ? { posSoldBy: soldBy } : {}),
      ...(status && status in STATUS_FILTERS ? STATUS_FILTERS[status] : {}),
      ...(paymentMethod && PAYMENT_METHODS.has(paymentMethod) ? { paymentMethod } : {}),
      ...(since && !Number.isNaN(since.getTime()) ? { createdAt: { gte: since } } : {}),
    },
    include: SALE_INCLUDE,
    orderBy: { createdAt: "desc" },
    take: Math.min(Math.max(1, Math.floor(limit)), 200),
  });

  return orders.map(toSaleView);
}

/** Everyone who has made a POS sale, A to Z, for the history filter. */
export async function listPosSellers(db: PrismaClient): Promise<string[]> {
  const rows = await db.order.findMany({
    where: { channel: "pos", posSoldBy: { not: null } },
    distinct: ["posSoldBy"],
    select: { posSoldBy: true },
    orderBy: { posSoldBy: "asc" },
  });

  return rows.map((row) => row.posSoldBy!);
}

function toSaleView(order: SaleRow) {
  const holdTimes = order.StockHold.map((hold) => hold.expiresAt.getTime());

  return {
    orderId: order.id,
    orderNumber: order.orderNumber,
    status: order.status,
    paymentMethod: order.paymentMethod,
    soldBy: order.posSoldBy,
    // Where the emailed receipt went (the last address, if sent more than once)
    receiptEmail: order.shippingEmail,
    discountCents: toCents(Number(order.campaignDiscount ?? 0)),
    discountName: order.campaignName,
    totalCents: toCents(Number(order.total)),
    serviceFeeCents: toCents(Number(order.platformFeeAmount ?? 0)),
    paymentIntentId: order.stripePaymentIntentId,
    transferId: order.stripeTransferId,
    refundedAt: order.refundedAt,
    holdExpiresAt: holdTimes.length > 0 ? new Date(Math.min(...holdTimes)) : null,
    createdAt: order.createdAt,
    items: order.OrderItem.map((item) => ({
      name: item.Product.name,
      sku: item.sku,
      size: item.ProductVariant?.size ?? null,
      color: item.ProductVariant?.color ?? null,
      quantity: item.quantity,
      priceCents: toCents(Number(item.price)),
    })),
  };
}

/** Why a sale was cancelled, for the step log. */
export type CancelReason = "staff" | "customer" | "expired" | "failed" | "payment-cancelled";

export async function cancelSale({ db }: { db: PrismaClient }, orderId: string, reason: CancelReason = "staff") {
  const cancelled = await db.$transaction(async (tx) => {
    const { count } = await tx.order.updateMany({
      where: { id: orderId, channel: "pos", status: "PENDING", stripePaymentIntentId: null },
      data: { status: "CANCELLED" },
    });

    if (count === 0) {
      const order = await tx.order.findFirst({ where: { id: orderId, channel: "pos" }, select: { status: true } });

      if (!order) throw new PosSaleError("sale_not_found", "Sale not found");
      if (order.status !== "CANCELLED") {
        throw new PosSaleError("already_paid", "This sale is already paid. Refund it instead of cancelling.");
      }
    }

    await tx.stockHold.deleteMany({ where: { orderId } });

    return count > 0;
  });

  if (cancelled) {
    const order = await db.order.findUnique({ where: { id: orderId }, select: { orderNumber: true } });

    posLog("cancelled", { order: order?.orderNumber ?? orderId, reason });
  }
}

// ---------------------------------------------------------------------------
// Mark paid
// ---------------------------------------------------------------------------

export interface MarkPaidDeps extends Clock {
  db: PrismaClient;
  payments: PaymentGateway;
  connectedAccountId?: string;
  /** After the order is paid, e.g. mirror it to Sanity. Failures are logged, not thrown. */
  onPaid?: (orderId: string) => Promise<void>;
}

export type MarkPaidResult =
  | {
      status: "paid";
      orderId: string;
      orderNumber: string;
      paymentIntentId: string;
      transferId: string | null;
      transferError?: string;
    }
  | { status: "not_found" }
  | { status: "choose"; options: Array<Pick<PaymentCandidate, "id" | "amount" | "created" | "cardBrand" | "last4">> };

export async function markStripeAppSalePaid(
  deps: MarkPaidDeps,
  orderId: string,
  { paymentIntentId: chosenId }: { paymentIntentId?: string } = {},
): Promise<MarkPaidResult> {
  const order = await deps.db.order.findFirst({ where: { id: orderId, channel: "pos", paymentMethod: "stripe_app" } });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");
  if (order.status === "CANCELLED") throw new PosSaleError("cancelled", "This sale was cancelled");

  const totalCents = toCents(Number(order.total));
  const since = new Date(order.createdAt.getTime() - PAYMENT_LOOKBACK_MINUTES * 60_000);
  const candidates = await deps.payments.listRecent(since);

  // Already paid (Mark paid pressed again, or a transfer to retry)
  if (order.stripePaymentIntentId) {
    const paid = candidates.find((p) => p.id === order.stripePaymentIntentId);

    return { ...paidResult(order, order.stripePaymentIntentId), ...(await ensureTransfer(deps, order, paid?.chargeId ?? null)) };
  }

  const linked = await deps.db.order.findMany({
    where: { stripePaymentIntentId: { in: candidates.map((p) => p.id) } },
    select: { stripePaymentIntentId: true },
  });
  const match = matchPayment({
    candidates,
    totalCents,
    linkedIds: new Set(linked.map((o) => o.stripePaymentIntentId!)),
    chosenId,
  });

  if (match.kind === "none") {
    posLog("stripe-app.no-payment", { order: order.orderNumber, total: totalCents / 100 });

    return { status: "not_found" };
  }
  if (match.kind === "invalid_choice") {
    throw new PosSaleError("invalid_choice", "That payment doesn't match this sale or is already used");
  }
  if (match.kind === "choose") {
    posLog("stripe-app.choose", { order: order.orderNumber, matches: match.options.length });

    return {
      status: "choose",
      options: match.options.map(({ id, amount, created, cardBrand, last4 }) => ({ id, amount, created, cardBrand, last4 })),
    };
  }

  const payment = match.payment;

  try {
    await deps.db.$transaction(async (tx) => {
      const { count } = await tx.order.updateMany({
        where: { id: orderId, status: "PENDING", stripePaymentIntentId: null },
        data: { status: "PROCESSING", stripePaymentIntentId: payment.id },
      });

      // Someone else marked it paid or cancelled it in the meantime
      if (count === 0) throw new RaceLost();

      const items = await tx.orderItem.findMany({ where: { orderId }, select: { variantId: true, quantity: true } });

      for (const item of items) {
        if (!item.variantId) continue;
        // Taken even if the hold has expired: the customer has paid. Never below zero.
        await tx.$executeRaw`
          UPDATE "ProductVariant" SET stock = GREATEST(0, stock - ${item.quantity}) WHERE id = ${item.variantId}`;
      }

      await tx.stockHold.deleteMany({ where: { orderId } });

      // The Stripe webhook skips payment intents already in WebhookLog, so it
      // won't decrement this sale's stock a second time.
      await tx.webhookLog.createMany({
        data: [{ paymentIntentId: payment.id, eventType: "pos.stripe_app_paid", orderId }],
        skipDuplicates: true,
      });
    });
  } catch (error) {
    if (error instanceof RaceLost) return markStripeAppSalePaid(deps, orderId, { paymentIntentId: chosenId });
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new PosSaleError("payment_taken", "That payment was just linked to another sale");
    }
    throw error;
  }

  posLog("paid", { order: order.orderNumber, via: "mark-paid", payment: payment.id });

  if (deps.onPaid) {
    try {
      await deps.onPaid(orderId);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: order.orderNumber }, error);
    }
  }

  const paidOrder = await deps.db.order.findUniqueOrThrow({ where: { id: orderId } });

  return { ...paidResult(paidOrder, payment.id), ...(await ensureTransfer(deps, paidOrder, payment.chargeId)) };
}

class RaceLost extends Error {}

type OrderRow = Awaited<ReturnType<PrismaClient["order"]["findUniqueOrThrow"]>>;

function paidResult(order: OrderRow, paymentIntentId: string) {
  return { status: "paid" as const, orderId: order.id, orderNumber: order.orderNumber, paymentIntentId };
}

// Sends the client their share (total − platform fee) from this charge, once.
// A failure leaves the sale paid; pressing Mark paid again retries it.
async function ensureTransfer(
  deps: MarkPaidDeps,
  order: OrderRow,
  chargeId: string | null,
): Promise<{ transferId: string | null; transferError?: string }> {
  if (order.stripeTransferId) return { transferId: order.stripeTransferId };

  const destination = order.connectedAccountId || deps.connectedAccountId;

  if (!destination) return { transferId: null };
  if (!chargeId) return { transferId: null, transferError: "Couldn't find the charge for this payment" };

  const amountCents = toCents(Number(order.total)) - toCents(Number(order.platformFeeAmount ?? 0));

  try {
    const transfer = await deps.payments.transfer({
      amountCents,
      destination,
      sourceTransaction: chargeId,
      orderId: order.id,
      orderNumber: order.orderNumber,
    });

    await deps.db.order.update({ where: { id: order.id }, data: { stripeTransferId: transfer.id } });
    posLog("transfer.sent", { order: order.orderNumber, transfer: transfer.id, amount: amountCents / 100 });

    return { transferId: transfer.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    posLogError("transfer.failed", { order: order.orderNumber }, message);

    return { transferId: null, transferError: message };
  }
}

// ---------------------------------------------------------------------------
// Refund
// ---------------------------------------------------------------------------

export interface RefundDeps extends Clock {
  db: PrismaClient;
  payments: PaymentGateway;
  /** After the refund is saved, e.g. mirror the order to Sanity. Failures are logged, not thrown. */
  onRefunded?: (orderId: string) => Promise<void>;
}

/**
 * Refunds a paid POS sale in full. The client's share is taken back first, so
 * the platform never pays a refund out of its own pocket; if that fails, the
 * card isn't refunded. Both Stripe calls are idempotent, so a failed refund can
 * simply be tried again. The order becomes CANCELLED with refundedAt set, and
 * the items go back in stock unless `restock` is false (e.g. damaged).
 */
export async function refundStripeAppSale(
  deps: RefundDeps,
  orderId: string,
  { restock = true }: { restock?: boolean } = {},
) {
  const now = (deps.now ?? (() => new Date()))();
  const order = await deps.db.order.findFirst({ where: { id: orderId, channel: "pos" } });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");
  if (order.refundedAt) return refundResult(order, order.stripeRefundId, false);
  // Cash goes back by hand from the till: nothing to undo in Stripe
  if (order.paymentMethod === "cash") return refundCashSale(deps, order, now, restock);
  if (!order.stripePaymentIntentId || order.status === "PENDING" || order.status === "CANCELLED") {
    throw new PosSaleError("not_paid", "This sale wasn't paid, so there's nothing to refund");
  }

  try {
    await deps.payments.reverseTransfers({ orderId, orderNumber: order.orderNumber });
  } catch (error) {
    posLogError("refund.failed", { order: order.orderNumber, step: "take back client share" }, error);
    throw new PosSaleError(
      "refund_failed",
      `Couldn't take back the client's share, so the card wasn't refunded: ${errorMessage(error)}`,
    );
  }

  let refundId: string;

  try {
    refundId = (
      await deps.payments.refund({ paymentIntentId: order.stripePaymentIntentId, orderId, orderNumber: order.orderNumber })
    ).id;
  } catch (error) {
    posLogError("refund.failed", { order: order.orderNumber, step: "refund card" }, error);
    throw new PosSaleError("refund_failed", `Couldn't refund the card: ${errorMessage(error)}`);
  }

  const restocked = await markRefunded(deps.db, orderId, now, refundId, restock);

  posLog("refunded", { order: order.orderNumber, refund: refundId, restocked });

  if (deps.onRefunded) {
    try {
      await deps.onRefunded(orderId);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: order.orderNumber }, error);
    }
  }

  return refundResult(order, refundId, restocked);
}

async function refundCashSale(deps: RefundDeps, order: OrderRow, now: Date, restock: boolean) {
  if (order.status === "PENDING" || order.status === "CANCELLED") {
    throw new PosSaleError("not_paid", "This sale wasn't paid, so there's nothing to refund");
  }

  const restocked = await markRefunded(deps.db, order.id, now, null, restock);

  posLog("refunded", { order: order.orderNumber, via: "cash", restocked });
  if (deps.onRefunded) {
    try {
      await deps.onRefunded(order.id);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: order.orderNumber }, error);
    }
  }

  return refundResult(order, null, restocked);
}

// Only the first of two simultaneous refunds gets past the update; it puts the items back
async function markRefunded(db: PrismaClient, orderId: string, now: Date, refundId: string | null, restock: boolean) {
  return db.$transaction(async (tx) => {
    const { count } = await tx.order.updateMany({
      where: { id: orderId, refundedAt: null },
      data: { status: "CANCELLED", refundedAt: now, stripeRefundId: refundId },
    });

    if (count === 0 || !restock) return false;

    const items = await tx.orderItem.findMany({ where: { orderId }, select: { variantId: true, quantity: true } });

    for (const item of items) {
      if (!item.variantId) continue;
      await tx.$executeRaw`UPDATE "ProductVariant" SET stock = stock + ${item.quantity} WHERE id = ${item.variantId}`;
    }

    return true;
  });
}

function refundResult(order: OrderRow, refundId: string | null, restocked: boolean) {
  return { status: "refunded" as const, orderId: order.id, orderNumber: order.orderNumber, refundId, restocked };
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
