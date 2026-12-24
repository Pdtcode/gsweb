import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { availableStock } from "@/lib/pos/stock-holds";
import {
  cancelSale,
  createStripeAppSale,
  getSale,
  listPosSales,
  listPosSellers,
  markStripeAppSalePaid,
  refundStripeAppSale,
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
    refund: vi.fn(async (_args: Parameters<PaymentGateway["refund"]>[0]) => ({ id: "re_1" })),
    reverseTransfers: vi.fn(async (_args: Parameters<PaymentGateway["reverseTransfers"]>[0]) => ({
      reversalIds: ["trr_1"],
    })),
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

describe("refunding a Stripe-app sale", () => {
  async function paidSale(payments = fakeGateway()) {
    const sale = await createStripeAppSale(deps(), hoodieAndSticker());

    await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId);

    return sale;
  }

  it("refunds the card, takes back the client's share and puts the items back in stock", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);
    const onRefunded = vi.fn(async () => {});

    clock = minutes(30);
    const result = await refundStripeAppSale({ db, payments, now, onRefunded }, sale.orderId);

    expect(result).toMatchObject({
      status: "refunded",
      orderNumber: sale.orderNumber,
      refundId: "re_1",
    });
    expect(payments.reverseTransfers).toHaveBeenCalledWith({
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
    });
    expect(payments.refund).toHaveBeenCalledWith({
      paymentIntentId: "pi_tap_1",
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
    });
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "CANCELLED",
      refundedAt: clock,
      stripeRefundId: "re_1",
    });
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
    expect(onRefunded).toHaveBeenCalledWith(sale.orderId);
  });

  it("takes back the client's share before refunding the card", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    await refundStripeAppSale({ db, payments, now }, sale.orderId);

    expect(payments.reverseTransfers.mock.invocationCallOrder[0]).toBeLessThan(
      payments.refund.mock.invocationCallOrder[0],
    );
  });

  it("can leave the items out of stock, e.g. when they come back damaged", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    await refundStripeAppSale({ db, payments, now }, sale.orderId, {
      restock: false,
    });

    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
  });

  it("refunds once: pressing Refund again changes nothing", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    await refundStripeAppSale({ db, payments, now }, sale.orderId);
    const again = await refundStripeAppSale({ db, payments, now }, sale.orderId);

    expect(again.status).toBe("refunded");
    expect(payments.refund).toHaveBeenCalledTimes(1);
    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
  });

  it("puts the stock back only once when Refund is pressed on two devices at the same time", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    await Promise.all([
      refundStripeAppSale({ db, payments, now }, sale.orderId),
      refundStripeAppSale({ db, payments, now }, sale.orderId),
    ]);

    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
  });

  it("refuses to refund a sale that was never paid", async () => {
    const payments = fakeGateway();
    const pending = await createStripeAppSale(deps(), {
      lines: [{ variantId: ids["HOODIE-L"], quantity: 1 }],
    });
    const cancelled = await createStripeAppSale(deps(), {
      lines: [{ variantId: ids["HOODIE-L"], quantity: 1 }],
    });

    await cancelSale({ db }, cancelled.orderId);

    await expect(refundStripeAppSale({ db, payments, now }, pending.orderId)).rejects.toMatchObject({
      code: "not_paid",
    });
    await expect(refundStripeAppSale({ db, payments, now }, cancelled.orderId)).rejects.toMatchObject({
      code: "not_paid",
    });
    await expect(refundStripeAppSale({ db, payments, now }, "missing")).rejects.toMatchObject({
      code: "sale_not_found",
    });
    expect(payments.refund).not.toHaveBeenCalled();
    expect(payments.reverseTransfers).not.toHaveBeenCalled();
  });

  it("doesn't refund the card when the client's share can't be taken back", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    payments.reverseTransfers.mockRejectedValueOnce(new Error("Insufficient funds in the connected account"));

    await expect(refundStripeAppSale({ db, payments, now }, sale.orderId)).rejects.toMatchObject({
      code: "refund_failed",
      message: expect.stringContaining("Insufficient funds"),
    });
    expect(payments.refund).not.toHaveBeenCalled();
    expect((await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).status).toBe("PROCESSING");
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("changes nothing when the card refund fails, so it can be tried again", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    payments.refund.mockRejectedValueOnce(new Error("Stripe down"));

    await expect(refundStripeAppSale({ db, payments, now }, sale.orderId)).rejects.toMatchObject({
      code: "refund_failed",
    });
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "PROCESSING",
      refundedAt: null,
    });

    expect((await refundStripeAppSale({ db, payments, now }, sale.orderId)).status).toBe("refunded");
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
  });

  it("won't send the client their share again after a refund", async () => {
    const payments = fakeGateway();
    const sale = await paidSale(payments);

    await refundStripeAppSale({ db, payments, now }, sale.orderId);

    await expect(markStripeAppSalePaid({ db, payments, connectedAccountId, now }, sale.orderId)).rejects.toMatchObject({
      code: "cancelled",
    });
    expect(payments.transfer).toHaveBeenCalledTimes(1);
  });
});

describe("POS sales history", () => {
  it("lists POS sales newest first with status, refund and items, leaving web orders out", async () => {
    const payments = fakeGateway();
    const first = await createStripeAppSale(deps(), hoodieAndSticker());

    await markStripeAppSalePaid({ db, payments, connectedAccountId, now }, first.orderId);
    await refundStripeAppSale({ db, payments, now }, first.orderId);

    clock = minutes(10);
    const second = await createStripeAppSale(deps(), {
      lines: [{ variantId: ids["STICKER-Default"], quantity: 2 }],
    });

    await db.order.create({
      data: {
        orderNumber: "ORD-WEB-1",
        userId: (await db.user.findFirstOrThrow()).id,
        total: 10,
        status: "PROCESSING",
      },
    });

    const sales = await listPosSales(db);

    expect(sales.map((s) => s.orderNumber)).toEqual([second.orderNumber, first.orderNumber]);
    expect(sales[0]).toMatchObject({
      status: "PENDING",
      refundedAt: null,
      totalCents: second.totalCents,
    });
    expect(sales[0].items).toEqual([expect.objectContaining({ sku: "STICKER-Default", quantity: 2 })]);
    expect(sales[1]).toMatchObject({
      status: "CANCELLED",
      refundedAt: expect.any(Date),
      paymentIntentId: "pi_tap_1",
    });
  });

  describe("filters", () => {
    // One sale in each state: paid on the reader, paid by QR (yesterday), waiting, cancelled, refunded
    async function salesInEveryState() {
      const sale = async (data: Record<string, unknown>) => {
        clock = minutes(1);
        const created = await createStripeAppSale(deps(), { lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }] });

        await db.order.update({ where: { id: created.orderId }, data });

        return created.orderNumber;
      };

      return {
        paidReader: await sale({ status: "PROCESSING", paymentMethod: "reader" }),
        paidQrYesterday: await sale({ status: "DELIVERED", paymentMethod: "qr", createdAt: new Date(clock.getTime() - 86_400_000) }),
        waiting: await sale({}),
        cancelled: await sale({ status: "CANCELLED" }),
        refunded: await sale({ status: "CANCELLED", refundedAt: clock }),
      };
    }
    const numbers = (sales: Array<{ orderNumber: string }>) => sales.map((sale) => sale.orderNumber).sort();

    it("shows only paid sales, never refunded ones, when asked for paid", async () => {
      const n = await salesInEveryState();

      expect(numbers(await listPosSales(db, { status: "paid" }))).toEqual([n.paidReader, n.paidQrYesterday].sort());
    });

    it("can show only unpaid, cancelled or refunded sales", async () => {
      const n = await salesInEveryState();

      expect(numbers(await listPosSales(db, { status: "unpaid" }))).toEqual([n.waiting]);
      expect(numbers(await listPosSales(db, { status: "cancelled" }))).toEqual([n.cancelled]);
      expect(numbers(await listPosSales(db, { status: "refunded" }))).toEqual([n.refunded]);
      expect(await listPosSales(db, { status: "all" })).toHaveLength(5);
    });

    it("filters by how it was paid and by date, together with the status", async () => {
      const n = await salesInEveryState();

      expect(numbers(await listPosSales(db, { status: "paid", paymentMethod: "qr" }))).toEqual([n.paidQrYesterday]);
      expect(numbers(await listPosSales(db, { status: "paid", since: new Date(clock.getTime() - 3_600_000) }))).toEqual([
        n.paidReader,
      ]);
    });

    it("ignores filter values it doesn't know, rather than hiding everything", async () => {
      await salesInEveryState();

      expect(await listPosSales(db, { status: "nonsense" as never, paymentMethod: "bitcoin" as never })).toHaveLength(5);
    });
  });

  it("returns at most the number asked for", async () => {
    for (let i = 0; i < 3; i++) {
      clock = minutes(1);
      await createStripeAppSale(deps(), {
        lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }],
      });
    }

    expect(await listPosSales(db, { limit: 2 })).toHaveLength(2);
  });

  it("records who made each sale and can show one person's sales", async () => {
    const sam = await createStripeAppSale(deps(), {
      lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }],
      soldBy: "Sam",
    });
    clock = minutes(1);
    const jamie = await createStripeAppSale(deps(), {
      lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }],
      soldBy: "Jamie",
    });

    expect(sam.soldBy).toBe("Sam");
    expect((await getSale(db, jamie.orderId)).soldBy).toBe("Jamie");
    expect((await db.order.findUniqueOrThrow({ where: { id: sam.orderId } })).posSoldBy).toBe("Sam");
    expect((await listPosSales(db, { soldBy: "Sam" })).map((s) => s.orderNumber)).toEqual([sam.orderNumber]);
    expect(await listPosSales(db)).toHaveLength(2);
  });

  it("lists the people who have made sales, for the history filter", async () => {
    for (const soldBy of ["Sam", "Jamie", "Sam", undefined]) {
      clock = minutes(1);
      await createStripeAppSale(deps(), { lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }], soldBy });
    }

    expect(await listPosSellers(db)).toEqual(["Jamie", "Sam"]);
  });
});
