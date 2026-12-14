import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { completeQrSale } from "@/lib/pos/qr";
import { posReport } from "@/lib/pos/reports";
import { createPosSale, refundStripeAppSale, type PaymentGateway, type PosPaymentMethod } from "@/lib/pos/sales";
import type { PosPeople } from "@/lib/pos/session";

const db = createTestDb();
let clock = new Date("2026-12-14T18:00:00Z");
const now = () => clock;
const getPrices = async () => new Map([["hoodie", 80]]);

const people: PosPeople = {
  ownerPin: "1111",
  ownerName: "Peter",
  staff: [
    { key: "a", name: "Sam", pin: "2222", active: true },
    { key: "b", name: "Alex", pin: "3333", active: false },
  ],
};

let variantId: string;

beforeEach(async () => {
  clock = new Date("2026-12-14T18:00:00Z");
  await resetDb(db);
  variantId = (await seedProduct(db, { slug: "hoodie", name: "Hoodie", stock: { "HOODIE-M": 50 } })).variantIds["HOODIE-M"];
});

afterAll(async () => {
  await db.$disconnect();
});

let paymentNumber = 0;

async function sale(soldBy: string, { quantity = 1, method = "qr" as PosPaymentMethod, paid = true } = {}) {
  const created = await createPosSale(
    { db, getPrices, now },
    { lines: [{ variantId, quantity }], soldBy },
    { paymentMethod: method, holdMinutes: 30 },
  );

  if (paid) {
    paymentNumber += 1;
    // Mark paid directly: the report only reads the order
    await db.order.update({
      where: { id: created.orderId },
      data: { status: "PROCESSING", stripePaymentIntentId: `pi_${paymentNumber}` },
    });
  }

  return created;
}

const noopPayments: PaymentGateway = {
  listRecent: async () => [],
  transfer: async () => ({ id: "tr" }),
  refund: async () => ({ id: `re_${Math.random()}` }),
  reverseTransfers: async () => ({ reversalIds: [] }),
};

const today = { from: new Date("2026-12-14T00:00:00Z"), to: new Date("2026-12-15T00:00:00Z") };

describe("POS sales report", () => {
  it("totals paid sales: count, items, takings, your fees and the client's share", async () => {
    await sale("Sam", { quantity: 2 }); // 160 + 8 fee
    await sale("Peter"); // 80 + 4 fee

    const report = await posReport(db, { ...today, people });

    expect(report.totals).toMatchObject({
      sales: 2,
      items: 3,
      takenCents: 25200,
      feesCents: 1200,
      clientShareCents: 24000,
      refunds: 0,
      refundedCents: 0,
    });
  });

  it("leaves out unpaid and cancelled sales, and counts refunds separately", async () => {
    await sale("Sam");
    await sale("Sam", { paid: false });
    const refunded = await sale("Sam");

    await refundStripeAppSale({ db, payments: noopPayments, now }, refunded.orderId);

    const report = await posReport(db, { ...today, people });

    expect(report.totals).toMatchObject({ sales: 1, takenCents: 8400, refunds: 1, refundedCents: 8400 });
  });

  it("totals the discounts given", async () => {
    const discounted = await sale("Sam");

    await db.order.update({ where: { id: discounted.orderId }, data: { campaignDiscount: 8, campaignName: "Friends 10%" } });
    await sale("Sam");

    expect((await posReport(db, { ...today, people })).totals.discountCents).toBe(800);
  });

  it("only counts sales in the chosen period", async () => {
    clock = new Date("2026-12-13T18:00:00Z");
    await sale("Sam");
    clock = new Date("2026-12-14T18:00:00Z");
    await sale("Sam");

    expect((await posReport(db, { ...today, people })).totals.sales).toBe(1);
  });

  it("breaks sales down by person, listing everyone on the staff list with whether they can sign in", async () => {
    await sale("Sam", { quantity: 2 });
    clock = new Date("2026-12-14T19:00:00Z");
    await sale("Sam");
    await sale("Peter");

    const report = await posReport(db, { ...today, people });

    expect(report.people).toEqual([
      { name: "Peter", role: "owner", canSignIn: true, sales: 1, items: 1, takenCents: 8400, refunds: 0, lastSaleAt: clock },
      { name: "Sam", role: "staff", canSignIn: true, sales: 2, items: 3, takenCents: 25200, refunds: 0, lastSaleAt: clock },
      { name: "Alex", role: "staff", canSignIn: false, sales: 0, items: 0, takenCents: 0, refunds: 0, lastSaleAt: null },
    ]);
  });

  it("still shows sales by someone who has since been removed from the staff list", async () => {
    await sale("Jordan");

    const report = await posReport(db, { ...today, people });

    expect(report.people.find((p) => p.name === "Jordan")).toMatchObject({ role: "former", canSignIn: false, sales: 1 });
  });

  it("breaks sales down by how the customer paid", async () => {
    await sale("Sam", { method: "reader" });
    await sale("Sam", { method: "reader" });
    await sale("Sam", { method: "qr" });

    const report = await posReport(db, { ...today, people });

    expect(report.byMethod).toEqual([
      { method: "reader", sales: 2, takenCents: 16800 },
      { method: "qr", sales: 1, takenCents: 8400 },
    ]);
  });

  it("refuses a period that is backwards or longer than a year", async () => {
    await expect(posReport(db, { from: today.to, to: today.from, people })).rejects.toMatchObject({ code: "bad_request" });
    await expect(
      posReport(db, { from: new Date("2025-01-01T00:00:00Z"), to: new Date("2026-12-14T00:00:00Z"), people }),
    ).rejects.toMatchObject({ code: "bad_request" });
  });

  it("works when the payment is recorded by the real flow too", async () => {
    const created = await sale("Sam", { paid: false });

    await completeQrSale({ db }, { orderId: created.orderId, paymentIntentId: "pi_real" });

    expect((await posReport(db, { ...today, people })).totals.sales).toBe(1);
  });
});
