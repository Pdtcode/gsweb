import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { availableStock } from "@/lib/pos/stock-holds";
import {
  cancelSale,
  createStripeAppSale,
  getSale,
  markStripeAppSalePaid,
  STRIPE_APP_HOLD_MINUTES,
  type PaymentGateway,
} from "@/lib/pos/sales";
import type { PaymentCandidate } from "@/lib/pos/payment-match";

const db = createTestDb();

let clock = new Date("2026-12-11T18:00:00Z");
const now = () => clock;
const minutes = (n: number) => new Date(clock.getTime() + n * 60_000);

// Sanity prices in dollars, keyed by product slug
const prices = new Map([
  ["hoodie", 80],
  ["sticker", 5],
]);
const getPrices = async (slugs: string[]) => new Map(slugs.filter((s) => prices.has(s)).map((s) => [s, prices.get(s)!]));

const connectedAccountId = "acct_client";

function stripePayment(over: Partial<PaymentCandidate> = {}): PaymentCandidate {
  return {
    id: "pi_tap_1",
    amount: 8925, // $85.00 + 5% fee
    currency: "usd",
    status: "succeeded",
    created: Math.floor(clock.getTime() / 1000),
    paymentMethodTypes: ["card_present"],
    chargeId: "ch_tap_1",
    cardBrand: "visa",
    last4: "4242",
    ...over,
  };
}

function fakeGateway(payments: PaymentCandidate[] = [stripePayment()]) {
  return {
    listRecent: vi.fn(async (_since: Date) => payments),
    transfer: vi.fn(async (_args: Parameters<PaymentGateway["transfer"]>[0]) => ({ id: "tr_1" })),
  } satisfies PaymentGateway;
}

async function stockOf(variantId: string) {
  return (await db.productVariant.findUniqueOrThrow({ where: { id: variantId } })).stock;
}

let ids: Record<string, string>;

beforeEach(async () => {
  clock = new Date("2026-12-11T18:00:00Z");
  await resetDb(db);
  const hoodie = await seedProduct(db, { slug: "hoodie", stock: { "HOODIE-M": 1, "HOODIE-L": 5 } });
  const sticker = await seedProduct(db, { slug: "sticker", stock: { "STICKER-Default": 10 } });

  ids = { ...hoodie.variantIds, ...sticker.variantIds };
});

afterAll(async () => {
  await db.$disconnect();
});

const deps = () => ({ db, getPrices, now, connectedAccountId });
const hoodieAndSticker = () => ({
  lines: [
    { variantId: ids["HOODIE-M"], quantity: 1 },
    { variantId: ids["STICKER-Default"], quantity: 1 },
  ],
});

describe("starting a Stripe-app sale", () => {
  it("prices it on the server and saves a PENDING POS order", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    expect(sale).toMatchObject({ subtotalCents: 8500, serviceFeeCents: 425, totalCents: 8925 });
    expect(sale.orderNumber).toMatch(/^POS-/);

    const order = await db.order.findUniqueOrThrow({ where: { id: sale.orderId }, include: { OrderItem: true } });

    expect(order).toMatchObject({
      status: "PENDING",
      channel: "pos",
      paymentMethod: "stripe_app",
      deliveryMethod: "inperson",
      connectedAccountId,
      stripePaymentIntentId: null,
    });
    expect(Number(order.total)).toBe(89.25);
    expect(Number(order.platformFeeAmount)).toBe(4.25);
    expect(order.OrderItem.map((i) => [i.sku, i.quantity, Number(i.price)]).sort()).toEqual([
      ["HOODIE-M", 1, 80],
      ["STICKER-Default", 1, 5],
    ]);
  });

  it("holds the stock without taking it away", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
    expect((await availableStock(db, [ids["HOODIE-M"]], now())).get(ids["HOODIE-M"])).toBe(0);
    expect(sale.holdExpiresAt).toEqual(minutes(STRIPE_APP_HOLD_MINUTES));
  });

  it("refuses a second sale of the last unit while it is held", async () => {
    await createStripeAppSale(deps(), hoodieAndSticker());

    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] }),
    ).rejects.toMatchObject({ code: "insufficient_stock" });
  });

  it("lets only one of two simultaneous sales take the last unit", async () => {
    const results = await Promise.allSettled([
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] }),
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] }),
    ]);

    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    expect(await db.stockHold.count()).toBe(1);
  });

  it("frees the stock again once the hold expires", async () => {
    await createStripeAppSale(deps(), hoodieAndSticker());
    clock = minutes(STRIPE_APP_HOLD_MINUTES + 1);

    expect((await availableStock(db, [ids["HOODIE-M"]], now())).get(ids["HOODIE-M"])).toBe(1);
    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] }),
    ).resolves.toBeTruthy();
  });

  it("refuses unknown, retired or unpriced items and bad quantities", async () => {
    await expect(createStripeAppSale(deps(), { lines: [{ variantId: "nope", quantity: 1 }] })).rejects.toMatchObject({
      code: "unknown_item",
    });

    const retired = await seedProduct(db, { slug: "old-tee", stock: { "OLD-M": 3 }, isActive: false });

    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: retired.variantIds["OLD-M"], quantity: 1 }] }),
    ).rejects.toMatchObject({ code: "unknown_item" });

    const unpriced = await seedProduct(db, { slug: "no-price", stock: { "NP-M": 3 } });

    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: unpriced.variantIds["NP-M"], quantity: 1 }] }),
    ).rejects.toMatchObject({ code: "unpriced_item" });

    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-L"], quantity: 0 }] }),
    ).rejects.toMatchObject({ code: "bad_request" });
  });

  it("saves nothing when the stock check fails", async () => {
    await expect(
      createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 2 }] }),
    ).rejects.toMatchObject({ code: "insufficient_stock" });

    expect(await db.order.count()).toBe(0);
    expect(await db.stockHold.count()).toBe(0);
  });
});

describe("cancelling a Stripe-app sale", () => {
  it("releases the hold and cancels the order", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    await cancelSale({ db }, sale.orderId);

    expect(await db.stockHold.count()).toBe(0);
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect((await availableStock(db, [ids["HOODIE-M"]], now())).get(ids["HOODIE-M"])).toBe(1);
  });

  it("refuses to cancel a sale that is already paid", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    await markStripeAppSalePaid({ db, payments: fakeGateway(), connectedAccountId, now }, sale.orderId);

    await expect(cancelSale({ db }, sale.orderId)).rejects.toMatchObject({ code: "already_paid" });
  });
});

describe("marking a Stripe-app sale paid", () => {
  it("links the matching payment, takes the stock and releases the hold, once", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());
    const payments = fakeGateway();
    const onPaid = vi.fn(async () => {});

    const result = await markStripeAppSalePaid({ db, payments, connectedAccountId, now, onPaid }, sale.orderId);

    expect(result.status).toBe("paid");
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
    expect(await db.stockHold.count()).toBe(0);

    const order = await db.order.findUniqueOrThrow({ where: { id: sale.orderId } });

    expect(order).toMatchObject({ status: "PROCESSING", stripePaymentIntentId: "pi_tap_1", stripeTransferId: "tr_1" });
    expect(onPaid).toHaveBeenCalledWith(sale.orderId);

    // Pressing Mark paid again changes nothing
    const again = await markStripeAppSalePaid({ db, payments, connectedAccountId, now, onPaid }, sale.orderId);

    expect(again.status).toBe("paid");
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
    expect(payments.transfer).toHaveBeenCalledTimes(1);
  });

  it("looks for payments made since a little before the sale started", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());
    const payments = fakeGateway();

    await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    const since = payments.listRecent.mock.calls[0][0];

    expect(since.getTime()).toBeLessThan(clock.getTime());
    expect(clock.getTime() - since.getTime()).toBeLessThanOrEqual(10 * 60_000);
  });

  it("sends the client their share from that charge, keeping the platform fee", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());
    const payments = fakeGateway();

    await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    expect(payments.transfer).toHaveBeenCalledWith({
      amountCents: 8500,
      destination: connectedAccountId,
      sourceTransaction: "ch_tap_1",
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
    });
  });

  it("logs the payment so the Stripe webhook can't take the stock a second time", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    await markStripeAppSalePaid({ db, payments: fakeGateway(), connectedAccountId, now }, sale.orderId);

    expect(await db.webhookLog.findUnique({ where: { paymentIntentId: "pi_tap_1" } })).toMatchObject({
      orderId: sale.orderId,
    });
  });

  it("reports when no payment is found yet, and changes nothing", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    const result = await markStripeAppSalePaid(
      { db, payments: fakeGateway([stripePayment({ amount: 100 })]), connectedAccountId, now },
      sale.orderId,
    );

    expect(result.status).toBe("not_found");
    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
    expect(await db.stockHold.count()).toBe(2);
  });

  it("asks staff to choose between two matching payments, then uses the one chosen", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());
    const payments = fakeGateway([
      stripePayment({ id: "pi_a", chargeId: "ch_a" }),
      stripePayment({ id: "pi_b", chargeId: "ch_b", last4: "1111" }),
    ]);

    const first = await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    expect(first.status).toBe("choose");

    const chosen = await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId, {
      paymentIntentId: "pi_b",
    });

    expect(chosen.status).toBe("paid");
    expect((await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).stripePaymentIntentId).toBe("pi_b");
  });

  it("never links one payment to two sales", async () => {
    const first = await createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-L"], quantity: 1 }] });
    const second = await createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-L"], quantity: 1 }] });
    const payments = fakeGateway([stripePayment({ amount: first.totalCents })]);

    expect((await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, first.orderId)).status).toBe("paid");
    expect((await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, second.orderId)).status).toBe(
      "not_found",
    );
    expect(await stockOf(ids["HOODIE-L"])).toBe(4);
  });

  it("still takes the stock when the sale is marked paid after its hold expired", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    clock = minutes(STRIPE_APP_HOLD_MINUTES + 5);

    const result = await markStripeAppSalePaid({ db, payments: fakeGateway(), connectedAccountId, now }, sale.orderId);

    expect(result.status).toBe("paid");
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("refuses to mark a cancelled sale paid", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    await cancelSale({ db }, sale.orderId);

    await expect(
      markStripeAppSalePaid({ db, payments: fakeGateway(), connectedAccountId, now }, sale.orderId),
    ).rejects.toMatchObject({ code: "cancelled" });
  });

  it("keeps the sale paid when the transfer fails, and retries it on the next Mark paid", async () => {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());
    const payments = fakeGateway();

    payments.transfer.mockRejectedValueOnce(new Error("Stripe down"));

    const first = await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    expect(first).toMatchObject({ status: "paid", transferError: "Stripe down" });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);

    const retry = await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    expect(retry).toMatchObject({ status: "paid", transferId: "tr_1" });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });
});
