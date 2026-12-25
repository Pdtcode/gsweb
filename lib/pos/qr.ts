import QRCode from "qrcode";

import type { PrismaClient } from "@/lib/generated/prisma";
import { toCents } from "@/lib/pos/pricing";
import { formatPosLog, posLog, posLogError } from "@/lib/pos/log";
import { cancelSale, createPosSale, PosSaleError, type CreateSaleDeps, type SaleInput } from "@/lib/pos/sales";

/**
 * POS sales paid by QR code (docs/system/pos.md):
 *
 *   1. createQrSale     PENDING order + stock holds + a Stripe Checkout Session
 *                       in custom mode; the POS shows a QR code of a short link
 *                       on our site, /pos/pay/<order id>, where openQrPayment
 *                       gives our pay page the session (Sales started before
 *                       that page existed used Stripe's hosted page: still
 *                       forwarded there.)
 *   2. the customer scans and pays on their phone: one Apple Pay / Google Pay
 *      button, a card form below it
 *   3. completeQrSale   from the Stripe webhook, or checkQrSale from the POS
 *                       screen polling: takes the stock, releases the holds
 *   or cancelQrSale     closes the Checkout page, then releases the holds
 *
 * The page expires before the hold does, so a sale can't be paid after its
 * stock was freed.
 */
export const QR_CHECKOUT_MINUTES = 31; // Stripe's minimum is 30
export const QR_HOLD_MINUTES = 33;

export interface CheckoutState {
  status: "open" | "complete" | "expired";
  paid: boolean;
  paymentIntentId: string | null;
  /** Stripe's hosted page (older sales only) */
  url: string | null;
  /** For our own pay page (custom-mode session), while it's open */
  clientSecret: string | null;
}

export interface CheckoutGateway {
  /** A hosted payment page for the sale. Must be idempotent per order. */
  create(args: {
    orderId: string;
    orderNumber: string;
    lines: Array<{ name: string; unitAmountCents: number; quantity: number }>;
    serviceFeeCents: number;
    /** A POS discount, taken off the page total */
    discount?: { name: string; amountCents: number };
    /** What the platform keeps; the rest goes to `destination` */
    applicationFeeCents: number;
    destination?: string;
    expiresAt: Date;
    successUrl: string;
  }): Promise<{ id: string; url: string | null; clientSecret: string | null }>;
  get(id: string): Promise<CheckoutState>;
  /** Closes an open page. A page that was paid or expired meanwhile is returned as it is. */
  expire(id: string): Promise<CheckoutState>;
}

interface PaidHook {
  /** After the sale is paid, e.g. mirror it to Sanity. Failures are logged, not thrown. */
  onPaid?: (orderId: string) => Promise<void>;
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

export interface CreateQrSaleDeps extends CreateSaleDeps {
  checkout: CheckoutGateway;
  /** Where the customer lands after paying, e.g. https://gsdesignresearch.com */
  siteUrl: string;
}

export async function createQrSale(deps: CreateQrSaleDeps, input: SaleInput) {
  const now = (deps.now ?? (() => new Date()))();
  const sale = await createPosSale(deps, input, { paymentMethod: "qr", holdMinutes: QR_HOLD_MINUTES });

  try {
    const items = await deps.db.orderItem.findMany({
      where: { orderId: sale.orderId },
      include: { Product: { select: { name: true } }, ProductVariant: { select: { size: true, color: true } } },
    });
    const page = await deps.checkout.create({
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
      lines: items.map((item) => ({
        name: itemName(item.Product.name, item.ProductVariant),
        unitAmountCents: toCents(Number(item.price)),
        quantity: item.quantity,
      })),
      serviceFeeCents: sale.serviceFeeCents,
      ...(sale.discountCents > 0 ? { discount: { name: sale.discountName ?? "Discount", amountCents: sale.discountCents } } : {}),
      applicationFeeCents: sale.serviceFeeCents,
      destination: deps.connectedAccountId,
      expiresAt: new Date(now.getTime() + QR_CHECKOUT_MINUTES * 60_000),
      successUrl: `${siteOrigin(deps.siteUrl)}/pos/thanks`,
    });

    await deps.db.order.update({ where: { id: sale.orderId }, data: { stripeCheckoutSessionId: page.id } });
    posLog("qr.page-created", { order: sale.orderNumber, session: page.id });

    const link = payUrl(deps.siteUrl, sale.orderId);

    return { ...sale, payUrl: link, qrDataUrl: await qrDataUrl(link) };
  } catch (error) {
    // No page, no sale: free the stock straight away
    await cancelSale({ db: deps.db }, sale.orderId, "failed").catch(() => {});
    posLogError("qr.page-failed", { order: sale.orderNumber }, error);
    throw new PosSaleError("checkout_failed", "Couldn't create the QR payment. Try again.");
  }
}

function itemName(product: string, variant: { size: string | null; color: string | null } | null) {
  const label = [variant?.color, variant?.size && variant.size !== "Default" ? variant.size : null].filter(Boolean);

  return label.length > 0 ? `${product} (${label.join(" / ")})` : product;
}

const siteOrigin = (siteUrl: string) => siteUrl.replace(/\/$/, "");

/** The link in the QR code: short, on our site, forwarded to Stripe by openQrPayment. */
export const payUrl = (siteUrl: string, orderId: string) => `${siteOrigin(siteUrl)}/pos/pay/${orderId}`;

export async function qrDataUrl(url: string) {
  const svg = await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M" });

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// ---------------------------------------------------------------------------
// Paid
// ---------------------------------------------------------------------------

/**
 * Records a QR or card-reader sale as paid: links the payment, takes the stock
 * and releases the holds, once. Safe to call from the webhook and the POS
 * screen at the same time. A reader sale only accepts the payment that was
 * sent to its reader.
 */
/** Where a payment was noticed, for the step log. */
export type PaidVia = "webhook" | "screen" | "pay-page" | "cancel";

export async function completeQrSale(
  deps: { db: PrismaClient } & PaidHook,
  { orderId, paymentIntentId, via }: { orderId: string; paymentIntentId: string; via?: PaidVia },
): Promise<"paid" | "already_paid" | "not_pending"> {
  const result = await deps.db.$transaction(async (tx) => {
    // Only one caller gets past this; the second sees count 0
    const { count } = await tx.order.updateMany({
      where: {
        id: orderId,
        channel: "pos",
        status: "PENDING",
        stripePaymentIntentId: null,
        OR: [{ paymentMethod: "qr" }, { paymentMethod: "reader", posReaderPaymentIntentId: paymentIntentId }],
      },
      data: { status: "PROCESSING", stripePaymentIntentId: paymentIntentId },
    });

    if (count === 0) {
      const order = await tx.order.findUnique({ where: { id: orderId }, select: { stripePaymentIntentId: true } });

      return order?.stripePaymentIntentId === paymentIntentId ? ("already_paid" as const) : ("not_pending" as const);
    }

    const items = await tx.orderItem.findMany({ where: { orderId }, select: { variantId: true, quantity: true } });

    for (const item of items) {
      if (!item.variantId) continue;
      await tx.$executeRaw`
        UPDATE "ProductVariant" SET stock = GREATEST(0, stock - ${item.quantity}) WHERE id = ${item.variantId}`;
    }

    await tx.stockHold.deleteMany({ where: { orderId } });
    // So the web checkout path of the Stripe webhook skips this payment
    await tx.webhookLog.createMany({
      data: [{ paymentIntentId, eventType: "pos.paid", orderId }],
      skipDuplicates: true,
    });

    return "paid" as const;
  });

  const order = await deps.db.order.findUnique({ where: { id: orderId }, select: { orderNumber: true, status: true } });
  const fields = { order: order?.orderNumber ?? orderId, via, payment: paymentIntentId };

  if (result === "paid") posLog("paid", fields);
  if (result === "already_paid") posLog("paid.already", fields);
  if (result === "not_pending") {
    // e.g. paid after the sale was cancelled or expired: refund it in the Stripe Dashboard
    console.error(formatPosLog("paid.unexpected", { ...fields, status: order?.status ?? "no such order" }));
  }

  if (result === "paid" && deps.onPaid) {
    try {
      await deps.onPaid(orderId);
    } catch (error) {
      posLogError("sanity-sync.failed", { order: fields.order }, error);
    }
  }

  return result;
}

/**
 * For the Stripe webhook's payment_intent.succeeded: completes the QR or reader
 * sale the payment belongs to. Returns false for any other payment (web checkout).
 */
export async function handlePosPaymentIntent(
  deps: { db: PrismaClient } & PaidHook,
  intent: { id: string; metadata?: Record<string, string> | null },
): Promise<boolean> {
  const orderId = intent.metadata?.pos_order_id;

  if (intent.metadata?.channel !== "pos" || !orderId) return false;

  await completeQrSale(deps, { orderId, paymentIntentId: intent.id, via: "webhook" });

  return true;
}

// ---------------------------------------------------------------------------
// Check (POS screen polling) / cancel
// ---------------------------------------------------------------------------

export type QrCheckResult =
  | { status: "paid" }
  | { status: "waiting"; payUrl: string; qrDataUrl: string }
  | { status: "expired" }
  | { status: "cancelled" };

export async function checkQrSale(
  deps: { db: PrismaClient; checkout: CheckoutGateway; siteUrl: string } & PaidHook,
  orderId: string,
): Promise<QrCheckResult> {
  const order = await findQrOrder(deps.db, orderId);

  if (order.status === "CANCELLED") return { status: "cancelled" };
  if (order.status !== "PENDING") return { status: "paid" };
  if (!order.stripeCheckoutSessionId) return { status: "expired" };

  const page = await deps.checkout.get(order.stripeCheckoutSessionId);

  if (page.paid && page.paymentIntentId) {
    await completeQrSale(deps, { orderId, paymentIntentId: page.paymentIntentId, via: "screen" });

    return { status: "paid" };
  }

  if (page.status !== "open") {
    await cancelSale({ db: deps.db }, orderId, "expired");

    return { status: "expired" };
  }

  const link = payUrl(deps.siteUrl, orderId);

  return { status: "waiting", payUrl: link, qrDataUrl: await qrDataUrl(link) };
}

export async function cancelQrSale(deps: { db: PrismaClient; checkout: CheckoutGateway } & PaidHook, orderId: string) {
  const order = await findQrOrder(deps.db, orderId);

  if (order.status === "PENDING" && order.stripeCheckoutSessionId) {
    // Close the page first, so the customer can't pay a cancelled sale
    const page = await deps.checkout.expire(order.stripeCheckoutSessionId);

    if (page.paid && page.paymentIntentId) {
      await completeQrSale(deps, { orderId, paymentIntentId: page.paymentIntentId, via: "cancel" });
      throw new PosSaleError("already_paid", "The customer has just paid. Refund it from History if needed.");
    }
  }

  await cancelSale({ db: deps.db }, orderId);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Behind the QR code's short link, opened by the customer (no POS sign-in):
 * our pay page while the payment is open (or Stripe's hosted page, for older
 * sales). The order id is a random UUID, so the link can't be guessed.
 */
type QrPaymentPage =
  | { kind: "pay"; clientSecret: string; orderNumber: string }
  | { kind: "redirect"; url: string }
  | { kind: "paid" }
  | { kind: "closed" };

export async function openQrPayment(
  deps: { db: PrismaClient; checkout: CheckoutGateway } & PaidHook,
  orderId: string,
): Promise<QrPaymentPage> {
  if (!UUID.test(orderId)) return { kind: "closed" };

  const { page, orderNumber } = await qrPaymentPage(deps, orderId);

  // The customer scanned the code (or reloaded the page)
  posLog("pay-page.opened", { order: orderNumber ?? orderId, result: page.kind });

  return page;
}

async function qrPaymentPage(
  deps: { db: PrismaClient; checkout: CheckoutGateway } & PaidHook,
  orderId: string,
): Promise<{ page: QrPaymentPage; orderNumber?: string }> {
  const order = await deps.db.order.findFirst({
    where: { id: orderId, channel: "pos", paymentMethod: "qr" },
    select: { status: true, stripeCheckoutSessionId: true, orderNumber: true },
  });

  if (!order) return { page: { kind: "closed" } };

  const { orderNumber } = order;

  if (order.status === "CANCELLED" || !order.stripeCheckoutSessionId) return { page: { kind: "closed" }, orderNumber };
  if (order.status !== "PENDING") return { page: { kind: "paid" }, orderNumber };

  const page = await deps.checkout.get(order.stripeCheckoutSessionId);

  if (page.paid && page.paymentIntentId) {
    await completeQrSale(deps, { orderId, paymentIntentId: page.paymentIntentId, via: "pay-page" });

    return { page: { kind: "paid" }, orderNumber };
  }

  if (page.status !== "open") return { page: { kind: "closed" }, orderNumber };
  if (page.clientSecret) return { page: { kind: "pay", clientSecret: page.clientSecret, orderNumber }, orderNumber };

  return { page: page.url ? { kind: "redirect", url: page.url } : { kind: "closed" }, orderNumber };
}

/**
 * For the customer's pay page to watch its sale (public, polled every few
 * seconds): a database read only, no Stripe call. "closed" once staff cancel,
 * or once the hold has run out (the Stripe page closed before it anyway), so
 * the customer isn't left looking at a payment that can't go through.
 */
export async function qrPaymentStatus(
  deps: { db: PrismaClient; now?: () => Date },
  orderId: string,
): Promise<"open" | "paid" | "closed"> {
  if (!UUID.test(orderId)) return "closed";

  const order = await deps.db.order.findFirst({
    where: { id: orderId, channel: "pos", paymentMethod: "qr" },
    select: { status: true },
  });

  if (!order || order.status === "CANCELLED") return "closed";
  if (order.status !== "PENDING") return "paid";

  const now = (deps.now ?? (() => new Date()))();
  const held = await deps.db.stockHold.count({ where: { orderId, expiresAt: { gt: now } } });

  return held > 0 ? "open" : "closed";
}

async function findQrOrder(db: PrismaClient, orderId: string) {
  const order = await db.order.findFirst({
    where: { id: orderId, channel: "pos", paymentMethod: "qr" },
    select: { status: true, stripeCheckoutSessionId: true },
  });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");

  return order;
}
