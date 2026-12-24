import type { PrismaClient } from "@/lib/generated/prisma";
import { completeQrSale, type PaidVia } from "@/lib/pos/qr";
import { posLog, posLogError } from "@/lib/pos/log";
import { reviewScreen } from "@/lib/pos/review";
import { cancelSale, createPosSale, PosSaleError, quotePosSale, type CreateSaleDeps, type SaleInput } from "@/lib/pos/sales";

/**
 * POS sales paid on a Stripe smart reader (WisePOS E, S700), driven from our
 * server, so the POS page works in any browser (docs/system/pos.md):
 *
 *   1. createReaderSale  PENDING order + stock holds + a card_present
 *                        PaymentIntent, sent to the chosen reader. With
 *                        `review`, the reader first shows the order with Pay /
 *                        Cancel buttons; checkReaderSale asks for the card once
 *                        the customer taps Pay, or cancels on Cancel
 *   2. the customer taps, inserts or swipes on the reader
 *   3. checkReaderSale   from the POS screen polling, or the Stripe webhook via
 *                        handlePosPaymentIntent: takes the stock, releases the holds
 *   or retryReaderSale   after a decline, asks the reader to collect again
 *   or cancelReaderSale  stops the reader, cancels the payment, releases the holds
 *
 * A destination charge like web checkout and QR: the platform keeps the
 * service fee and Stripe sends the rest to the client. Refunds go through the
 * same refundStripeAppSale as the other POS sales.
 */
export const READER_HOLD_MINUTES = 15;

export interface ReaderPaymentState {
  /**
   * waiting: the reader is asking for a card (or the payment is being approved)
   * reviewing: the customer is looking at the order; approved / declined: they tapped Pay / Cancel
   * failed: declined, timed out or the reader stopped; can be tried again
   */
  status: "waiting" | "reviewing" | "approved" | "declined" | "succeeded" | "failed" | "canceled";
  failureMessage: string | null;
  /** For a failure: "review" if the customer never answered the review (try again shows it again) */
  stage?: "review";
}

/** The reader can't take a payment right now (offline, busy, not found). The message is shown to staff. */
export class ReaderUnavailableError extends Error {}

export interface ReaderGateway {
  /** A card_present payment for the sale. Must be idempotent per order. */
  createPayment(args: {
    orderId: string;
    orderNumber: string;
    amountCents: number;
    /** What the platform keeps; the rest goes to `destination` */
    applicationFeeCents: number;
    destination?: string;
  }): Promise<{ id: string }>;
  /** Shows the order with Pay and Cancel buttons; the answer comes back through get(). */
  review(args: {
    readerId: string;
    paymentIntentId: string;
    orderId: string;
    title: string;
    description: string;
    payLabel: string;
  }): Promise<void>;
  /** Asks the reader to collect the payment (it shows the amount and waits for a card). */
  collect(args: { readerId: string; paymentIntentId: string }): Promise<void>;
  /** Shows the sale being rung up; "busy" if the reader is taking a payment, which is never covered. */
  showCart(args: {
    readerId: string;
    lines: Array<{ name: string; unitAmountCents: number; quantity: number }>;
    serviceFeeCents: number;
    discount?: { name: string; amountCents: number };
    totalCents: number;
  }): Promise<"shown" | "busy">;
  /** Takes a cart off the reader's screen; never cancels a payment. */
  clearCart(readerId: string): Promise<void>;
  get(args: { readerId: string; paymentIntentId: string }): Promise<ReaderPaymentState>;
  /** Stops the reader and cancels the payment. A payment approved meanwhile is returned as succeeded. */
  cancel(args: { readerId: string; paymentIntentId: string }): Promise<ReaderPaymentState>;
}

interface ReaderDeps {
  db: PrismaClient;
  reader: ReaderGateway;
  now?: () => Date;
  /** After the sale is paid, e.g. mirror it to Sanity. Failures are logged, not thrown. */
  onPaid?: (orderId: string) => Promise<void>;
}

export type ReaderCheckResult =
  | { status: "paid" }
  | { status: "waiting" }
  | { status: "reviewing" }
  | { status: "declined"; message: string }
  | { status: "failed"; message: string; stage?: "review" }
  | { status: "expired" }
  | { status: "cancelled" };

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

export async function createReaderSale(
  deps: CreateSaleDeps & ReaderDeps,
  input: SaleInput & { readerId: string; review?: boolean },
) {
  const readerId = typeof input?.readerId === "string" ? input.readerId.trim() : "";

  if (!readerId) throw new PosSaleError("bad_request", "Choose a card reader first");

  const started = Date.now();
  const sale = await createPosSale(deps, input, { paymentMethod: "reader", holdMinutes: READER_HOLD_MINUTES });
  const saleReady = Date.now();
  let paymentIntentId: string | null = null;

  try {
    paymentIntentId = (
      await deps.reader.createPayment({
        orderId: sale.orderId,
        orderNumber: sale.orderNumber,
        amountCents: sale.totalCents,
        applicationFeeCents: sale.serviceFeeCents,
        destination: deps.connectedAccountId,
      })
    ).id;
    const paymentReady = Date.now();
    const intentId = paymentIntentId;

    const link = { readerId, paymentIntentId: intentId };

    // The screen only learns the sale once both are done, so it can't cancel before the link is saved
    await Promise.all([
      deps.db.order.update({
        where: { id: sale.orderId },
        data: { posReaderId: readerId, posReaderPaymentIntentId: intentId },
      }),
      input.review ? showReview(deps, sale.orderId, link) : deps.reader.collect(link),
    ]);
    const done = Date.now();

    posLog("reader.sent", {
      order: sale.orderNumber,
      reader: readerId,
      payment: paymentIntentId,
      ms: done - started,
      "ms-sale": saleReady - started,
      "ms-payment": paymentReady - saleReady,
      "ms-reader": done - paymentReady,
      ...(input.review ? { review: true } : {}),
    });

    return { ...sale, readerId, paymentIntentId, review: Boolean(input.review) };
  } catch (error) {
    // Nothing to pay on the reader: cancel the payment and free the stock straight away
    if (paymentIntentId) await deps.reader.cancel({ readerId, paymentIntentId }).catch(() => {});
    await cancelSale({ db: deps.db }, sale.orderId, "failed").catch(() => {});
    posLogError("reader.send-failed", { order: sale.orderNumber, reader: readerId }, error);

    if (error instanceof ReaderUnavailableError) throw new PosSaleError("reader_unavailable", error.message);
    throw new PosSaleError("reader_failed", "Couldn't send the sale to the reader. Try again.");
  }
}

/**
 * Keeps the reader's screen in step with the sale being rung up (the POS calls
 * this as items change), so "Charge on reader" only has to ask for the card.
 * Prices exactly as the sale will; saves nothing and holds no stock.
 */
export async function showSaleOnReader(
  deps: CreateSaleDeps & Pick<ReaderDeps, "reader">,
  input: Pick<SaleInput, "lines" | "discountId"> & { readerId: string },
): Promise<"shown" | "busy" | "cleared"> {
  const readerId = typeof input?.readerId === "string" ? input.readerId.trim() : "";

  if (!readerId) throw new PosSaleError("bad_request", "Choose a card reader first");
  if (!Array.isArray(input.lines) || input.lines.length === 0) {
    await deps.reader.clearCart(readerId);

    return "cleared";
  }

  const { priced, discount, price } = await quotePosSale(deps, input);

  return deps.reader.showCart({
    readerId,
    lines: priced.map((line) => ({
      name: itemName(line.variant.Product.name, line.variant),
      unitAmountCents: line.unitPriceCents,
      quantity: line.quantity,
    })),
    serviceFeeCents: price.serviceFeeCents,
    ...(discount ? { discount: { name: discount.name, amountCents: discount.amountCents } } : {}),
    totalCents: price.totalCents,
  });
}

/** The order, as saved, on the reader's review screen. */
async function showReview(
  deps: Pick<ReaderDeps, "db" | "reader">,
  orderId: string,
  link: { readerId: string; paymentIntentId: string },
) {
  const order = await deps.db.order.findUniqueOrThrow({
    where: { id: orderId },
    select: {
      total: true,
      platformFeeAmount: true,
      campaignDiscount: true,
      campaignName: true,
      OrderItem: {
        select: {
          quantity: true,
          price: true,
          Product: { select: { name: true } },
          ProductVariant: { select: { size: true, color: true } },
        },
      },
    },
  });
  const cents = (value: unknown) => Math.round(Number(value ?? 0) * 100);
  const items = order.OrderItem.map((item) => ({
    name: itemName(item.Product.name, item.ProductVariant),
    unitAmountCents: cents(item.price),
    quantity: item.quantity,
  })).sort((a, b) => a.name.localeCompare(b.name) || a.unitAmountCents - b.unitAmountCents);
  const discountCents = cents(order.campaignDiscount);

  await deps.reader.review({
    ...link,
    orderId,
    ...reviewScreen({
      items,
      discount: discountCents > 0 ? { name: order.campaignName || "Discount", amountCents: discountCents } : null,
      serviceFeeCents: cents(order.platformFeeAmount),
      totalCents: cents(order.total),
    }),
  });
}

function itemName(product: string, variant: { size: string | null; color: string | null } | null) {
  const label = [variant?.color, variant?.size && variant.size !== "Default" ? variant.size : null].filter(Boolean);

  return label.length > 0 ? `${product} (${label.join(" / ")})` : product;
}

// ---------------------------------------------------------------------------
// Check (POS screen polling) / retry / cancel
// ---------------------------------------------------------------------------

export async function checkReaderSale(deps: ReaderDeps, orderId: string): Promise<ReaderCheckResult> {
  const order = await findReaderOrder(deps.db, orderId);

  if (order.status === "CANCELLED") return { status: "cancelled" };
  if (order.status !== "PENDING") return { status: "paid" };

  const link = readerLink(order);
  const state = await deps.reader.get(link);

  if (state.status === "succeeded") return paid(deps, orderId, link.paymentIntentId);
  if (state.status === "canceled") return cancelled(deps, orderId);
  if (holdExpired(deps, order)) return expire(deps, orderId, link);
  if (state.status === "waiting") return { status: "waiting" };
  if (state.status === "reviewing") return { status: "reviewing" };
  if (state.status === "approved") return askForCard(deps, order.orderNumber, link);
  if (state.status === "declined") return customerCancelled(deps, orderId, order.orderNumber, link);

  return { status: "failed", message: failureText(state), ...(state.stage ? { stage: state.stage } : {}) };
}

// The customer tapped Pay on the review: the reader asks for the card
async function askForCard(
  deps: ReaderDeps,
  orderNumber: string,
  link: { readerId: string; paymentIntentId: string },
): Promise<ReaderCheckResult> {
  posLog("reader.review-pay", { order: orderNumber, reader: link.readerId });

  try {
    await deps.reader.collect(link);
  } catch (error) {
    // Another screen's check got there first and the reader is already asking for this card
    const state = await deps.reader.get(link).catch(() => null);

    if (state?.status === "waiting") return { status: "waiting" };
    posLogError("reader.send-failed", { order: orderNumber, reader: link.readerId }, error);
    if (error instanceof ReaderUnavailableError) throw new PosSaleError("reader_unavailable", error.message);
    throw new PosSaleError("reader_failed", "Couldn't send the sale to the reader. Try again.");
  }

  return { status: "waiting" };
}

// The customer tapped Cancel on the review: nothing to pay, so free the stock
async function customerCancelled(
  deps: ReaderDeps,
  orderId: string,
  orderNumber: string,
  link: { readerId: string; paymentIntentId: string },
): Promise<ReaderCheckResult> {
  const state = await deps.reader.cancel(link);

  if (state.status === "succeeded") return paid(deps, orderId, link.paymentIntentId);
  if (state.status !== "canceled") return { status: "waiting" };

  await cancelSale({ db: deps.db }, orderId, "customer");
  posLog("reader.review-cancel", { order: orderNumber, reader: link.readerId });

  return {
    status: "declined",
    message: "The customer tapped Cancel on the reader. Change the order if needed and review again.",
  };
}

/** After a decline or timeout: the same payment, collected again, with the hold extended. */
export async function retryReaderSale(deps: ReaderDeps, orderId: string): Promise<ReaderCheckResult> {
  const order = await findReaderOrder(deps.db, orderId);

  if (order.status === "CANCELLED") return { status: "cancelled" };
  if (order.status !== "PENDING") return { status: "paid" };

  const link = readerLink(order);
  const state = await deps.reader.get(link);

  if (state.status === "succeeded") return paid(deps, orderId, link.paymentIntentId);
  if (state.status === "canceled") return cancelled(deps, orderId);
  if (holdExpired(deps, order)) return expire(deps, orderId, link);
  if (state.status === "waiting" || state.status === "reviewing" || state.status === "approved" || state.status === "declined") {
    return checkReaderSale(deps, orderId);
  }

  // Logged here rather than on every poll of the declined sale
  posLog("reader.retry", { order: order.orderNumber, reader: link.readerId, after: failureText(state) });

  try {
    // A review nobody answered is shown again; a declined card is asked for again
    if (state.stage === "review") await showReview(deps, orderId, link);
    else await deps.reader.collect(link);
  } catch (error) {
    posLogError("reader.send-failed", { order: order.orderNumber, reader: link.readerId }, error);
    if (error instanceof ReaderUnavailableError) throw new PosSaleError("reader_unavailable", error.message);
    throw new PosSaleError("reader_failed", "Couldn't send the sale to the reader. Try again.");
  }

  const now = clock(deps);

  await deps.db.stockHold.updateMany({
    where: { orderId },
    data: { expiresAt: new Date(now.getTime() + READER_HOLD_MINUTES * 60_000) },
  });

  return { status: state.stage === "review" ? "reviewing" : "waiting" };
}

export async function cancelReaderSale(deps: ReaderDeps, orderId: string) {
  const order = await findReaderOrder(deps.db, orderId);

  if (order.status === "PENDING" && order.posReaderPaymentIntentId) {
    // Stop the reader first, so the customer can't pay a cancelled sale
    const state = await deps.reader.cancel(readerLink(order));

    if (state.status === "succeeded") {
      await paid(deps, orderId, order.posReaderPaymentIntentId, "cancel");
      throw new PosSaleError("already_paid", "The customer has just paid. Refund it from History if needed.");
    }
    if (state.status !== "canceled") {
      throw new PosSaleError("reader_busy", "The card is being approved. Wait a moment, then try again.");
    }
  }

  await cancelSale({ db: deps.db }, orderId, "staff");
}

// ---------------------------------------------------------------------------

type ReaderOrder = Awaited<ReturnType<typeof findReaderOrder>>;

async function findReaderOrder(db: PrismaClient, orderId: string) {
  const order = await db.order.findFirst({
    where: { id: orderId, channel: "pos", paymentMethod: "reader" },
    select: {
      status: true,
      orderNumber: true,
      total: true,
      platformFeeAmount: true,
      campaignDiscount: true,
      campaignName: true,
      posReaderId: true,
      posReaderPaymentIntentId: true,
      StockHold: { select: { expiresAt: true } },
    },
  });

  if (!order) throw new PosSaleError("sale_not_found", "Sale not found");

  return order;
}

function readerLink(order: ReaderOrder) {
  if (!order.posReaderId || !order.posReaderPaymentIntentId) {
    throw new PosSaleError("reader_failed", "This sale was never sent to a reader. Cancel it and start again.");
  }

  return { readerId: order.posReaderId, paymentIntentId: order.posReaderPaymentIntentId };
}

const clock = (deps: { now?: () => Date }) => (deps.now ?? (() => new Date()))();

function holdExpired(deps: { now?: () => Date }, order: ReaderOrder) {
  const now = clock(deps).getTime();

  return order.StockHold.length === 0 || order.StockHold.some((hold) => hold.expiresAt.getTime() <= now);
}

async function paid(
  deps: ReaderDeps,
  orderId: string,
  paymentIntentId: string,
  via: PaidVia = "screen",
): Promise<ReaderCheckResult> {
  await completeQrSale(deps, { orderId, paymentIntentId, via });

  return { status: "paid" };
}

// The hold ran out: stop the reader so the sale can't be paid with its stock freed
async function expire(
  deps: ReaderDeps,
  orderId: string,
  link: { readerId: string; paymentIntentId: string },
): Promise<ReaderCheckResult> {
  const state = await deps.reader.cancel(link);

  if (state.status === "succeeded") return paid(deps, orderId, link.paymentIntentId);
  // Still being approved: check again on the next poll
  if (state.status !== "canceled") return { status: "waiting" };

  await cancelSale({ db: deps.db }, orderId, "expired");

  return { status: "expired" };
}

// The payment itself was cancelled (e.g. in the Stripe Dashboard): it can't be paid any more
async function cancelled(deps: ReaderDeps, orderId: string): Promise<ReaderCheckResult> {
  await cancelSale({ db: deps.db }, orderId, "payment-cancelled");

  return { status: "cancelled" };
}

function failureText(state: ReaderPaymentState) {
  return state.failureMessage || "The reader stopped before the card was paid.";
}
