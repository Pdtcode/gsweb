import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { completeQrSale } from "@/lib/pos/qr";
import { sendPosReceipt } from "@/lib/pos/receipt";
import { cancelSale, createPosSale, getSale } from "@/lib/pos/sales";

const db = createTestDb();
const now = () => new Date("2026-12-14T18:00:00Z");
const getPrices = async () => new Map([["hoodie", 80]]);

let variantId: string;

beforeEach(async () => {
  await resetDb(db);
  variantId = (await seedProduct(db, { slug: "hoodie", name: "Hoodie", stock: { "HOODIE-M": 3 } })).variantIds["HOODIE-M"];
});

afterAll(async () => {
  await db.$disconnect();
});

async function paidSale() {
  const sale = await createPosSale(
    { db, getPrices, now },
    { lines: [{ variantId, quantity: 1 }] },
    { paymentMethod: "qr", holdMinutes: 30 },
  );

  await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_1" });

  return sale;
}

const sender = () => vi.fn(async (_message: { to: string; subject: string; html: string; text: string }) => {});

describe("emailing a POS receipt", () => {
  it("sends the receipt with the items, fee and total, and remembers the address", async () => {
    const send = sender();
    const onSent = vi.fn(async () => {});
    const sale = await paidSale();

    await sendPosReceipt({ db, send, onSent }, sale.orderId, "  Sam@Example.com ");

    const message = send.mock.calls[0][0];

    expect(message.to).toBe("sam@example.com");
    expect(message.subject).toBe(`Your receipt - ${sale.orderNumber} | GrailSeekers`);
    expect(message.html).toContain("Hoodie");
    expect(message.html).toContain("$4.00"); // service fee
    expect(message.html).toContain("$84.00"); // total
    expect((await getSale(db, sale.orderId)).receiptEmail).toBe("sam@example.com");
    expect(onSent).toHaveBeenCalledWith(sale.orderId);
  });

  it("shows a POS discount on the receipt", async () => {
    const send = sender();
    const sale = await paidSale();

    await db.order.update({ where: { id: sale.orderId }, data: { campaignDiscount: 8, campaignName: "Friends 10%", total: 76 } });
    await sendPosReceipt({ db, send }, sale.orderId, "sam@example.com");

    expect(send.mock.calls[0][0].html).toContain("Friends 10%");
    expect(send.mock.calls[0][0].html).toContain("-$8.00");
    expect(send.mock.calls[0][0].text).toContain("Friends 10%: -$8.00");
  });

  it("can send it again, to a corrected address", async () => {
    const send = sender();
    const sale = await paidSale();

    await sendPosReceipt({ db, send }, sale.orderId, "sam@exmaple.com");
    await sendPosReceipt({ db, send }, sale.orderId, "sam@example.com");

    expect(send).toHaveBeenCalledTimes(2);
    expect((await getSale(db, sale.orderId)).receiptEmail).toBe("sam@example.com");
  });

  it.each(["", "sam", "sam@", "@example.com", "sam@example", "a b@example.com", `${"a".repeat(250)}@example.com`])(
    "refuses an address that isn't an email (%j)",
    async (email) => {
      const send = sender();
      const sale = await paidSale();

      await expect(sendPosReceipt({ db, send }, sale.orderId, email)).rejects.toMatchObject({ code: "bad_request" });
      expect(send).not.toHaveBeenCalled();
    },
  );

  it("only sends receipts for paid sales", async () => {
    const send = sender();
    const unpaid = await createPosSale({ db, getPrices, now }, { lines: [{ variantId, quantity: 1 }] }, { paymentMethod: "qr", holdMinutes: 30 });

    await expect(sendPosReceipt({ db, send }, unpaid.orderId, "sam@example.com")).rejects.toMatchObject({ code: "not_paid" });
    await cancelSale({ db }, unpaid.orderId);
    await expect(sendPosReceipt({ db, send }, unpaid.orderId, "sam@example.com")).rejects.toMatchObject({ code: "not_paid" });
    expect(send).not.toHaveBeenCalled();
  });

  it("says so when the email can't be sent, without saving the address", async () => {
    const send = sender();
    const sale = await paidSale();

    send.mockRejectedValueOnce(new Error("Gmail down"));

    await expect(sendPosReceipt({ db, send }, sale.orderId, "sam@example.com")).rejects.toMatchObject({ code: "receipt_failed" });
    expect((await getSale(db, sale.orderId)).receiptEmail).toBeNull();
  });

  it("doesn't send for a sale that isn't a POS sale", async () => {
    await expect(sendPosReceipt({ db, send: sender() }, "00000000-0000-0000-0000-000000000000", "sam@example.com")).rejects.toMatchObject({
      code: "sale_not_found",
    });
  });
});
