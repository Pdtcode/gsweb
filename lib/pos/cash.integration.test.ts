import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { createCashSale } from "@/lib/pos/cash";
import type { PosDiscount } from "@/lib/pos/discounts";
import { createStripeAppSale, listPosSales, refundStripeAppSale, type PaymentGateway } from "@/lib/pos/sales";

const db = createTestDb();
const now = () => new Date("2026-12-24T18:00:00Z");
const getPrices = async () =>
  new Map([
    ["hoodie", 80],
    ["sticker", 5],
  ]);

let ids: Record<string, string>;

beforeEach(async () => {
  await resetDb(db);
  ids = {
    ...(await seedProduct(db, { slug: "hoodie", stock: { "HOODIE-M": 1, "HOODIE-L": 5 } })).variantIds,
    ...(await seedProduct(db, { slug: "sticker", stock: { "STICKER-Default": 10 } })).variantIds,
  };
});

afterAll(async () => {
  await db.$disconnect();
});

const lines = () => [
  { variantId: ids["HOODIE-M"], quantity: 1 },
  { variantId: ids["STICKER-Default"], quantity: 2 },
];
const deps = (over: Record<string, unknown> = {}) => ({ db, getPrices, now, connectedAccountId: "acct_client", ...over });
const stockOf = async (variantId: string) => (await db.productVariant.findUniqueOrThrow({ where: { id: variantId } })).stock;

function noStripe() {
  return {
    listRecent: vi.fn(),
    transfer: vi.fn(),
    refund: vi.fn(),
    reverseTransfers: vi.fn(),
  } as unknown as PaymentGateway & Record<string, ReturnType<typeof vi.fn>>;
}

describe("a cash sale", () => {
  it("charges the items with no service fee and is paid at once", async () => {
    const sale = await createCashSale(deps(), { lines: lines(), soldBy: "Sam" });

    expect(sale).toMatchObject({ status: "paid", subtotalCents: 9000, serviceFeeCents: 0, totalCents: 9000, soldBy: "Sam" });
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "PROCESSING",
      channel: "pos",
      paymentMethod: "cash",
      deliveryMethod: "inperson",
      platformFeeAmount: expect.anything(),
      stripePaymentIntentId: null,
    });
    expect(Number((await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).platformFeeAmount)).toBe(0);
  });

  it("takes the stock straight away and leaves no hold behind", async () => {
    await createCashSale(deps(), { lines: lines() });

    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
    expect(await stockOf(ids["STICKER-Default"])).toBe(8);
    expect(await db.stockHold.count()).toBe(0);
  });

  it("applies a POS discount, still with no fee", async () => {
    const fiveOff: PosDiscount = {
      id: "popup",
      name: "Pop-up $5 off",
      type: "fixed",
      value: 5,
      applies: "auto",
      isActive: true,
      startsAt: null,
      endsAt: null,
      minSpendCents: null,
      productSlugs: [],
    };
    const sale = await createCashSale(deps({ getDiscounts: async () => [fiveOff] }), { lines: lines() });

    expect(sale).toMatchObject({ subtotalCents: 9000, discountCents: 500, serviceFeeCents: 0, totalCents: 8500 });
  });

  it("refuses stock that another, unpaid sale is holding", async () => {
    await createStripeAppSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] });

    await expect(createCashSale(deps(), { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] })).rejects.toMatchObject({
      code: "insufficient_stock",
    });
  });

  it("tells the database mirror about the paid sale", async () => {
    const onPaid = vi.fn(async () => {});
    const sale = await createCashSale(deps({ onPaid }), { lines: lines() });

    expect(onPaid).toHaveBeenCalledWith(sale.orderId);
  });

  it("is listed with the paid sales and can be filtered as cash", async () => {
    const sale = await createCashSale(deps(), { lines: lines() });

    expect((await listPosSales(db, { status: "paid" })).map((s) => s.orderId)).toContain(sale.orderId);
    expect((await listPosSales(db, { paymentMethod: "cash" })).map((s) => s.orderId)).toEqual([sale.orderId]);
    expect(await listPosSales(db, { paymentMethod: "reader" })).toEqual([]);
  });
});

describe("refunding a cash sale", () => {
  it("marks it refunded and puts the items back, without touching Stripe", async () => {
    const sale = await createCashSale(deps(), { lines: lines() });
    const payments = noStripe();
    const onRefunded = vi.fn(async () => {});

    const result = await refundStripeAppSale({ db, payments, now, onRefunded }, sale.orderId);

    expect(result).toMatchObject({ status: "refunded", refundId: null, restocked: true });
    expect(payments.refund).not.toHaveBeenCalled();
    expect(payments.reverseTransfers).not.toHaveBeenCalled();
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "CANCELLED",
      refundedAt: now(),
    });
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
    expect(onRefunded).toHaveBeenCalledWith(sale.orderId);
  });

  it("refunds once: pressing Refund again changes nothing", async () => {
    const sale = await createCashSale(deps(), { lines: lines() });

    await refundStripeAppSale({ db, payments: noStripe(), now }, sale.orderId);
    const again = await refundStripeAppSale({ db, payments: noStripe(), now }, sale.orderId);

    expect(again.status).toBe("refunded");
    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
  });

  it("can leave damaged items out of stock", async () => {
    const sale = await createCashSale(deps(), { lines: lines() });

    await refundStripeAppSale({ db, payments: noStripe(), now }, sale.orderId, { restock: false });

    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });
});
