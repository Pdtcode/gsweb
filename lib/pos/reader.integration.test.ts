import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { availableStock } from "@/lib/pos/stock-holds";
import { handlePosPaymentIntent } from "@/lib/pos/qr";
import { getSale } from "@/lib/pos/sales";
import {
  cancelReaderSale,
  checkReaderSale,
  createReaderSale,
  READER_HOLD_MINUTES,
  ReaderUnavailableError,
  retryReaderSale,
  showSaleOnReader,
  type ReaderGateway,
  type ReaderPaymentState,
} from "@/lib/pos/reader";

const db = createTestDb();

let clock = new Date("2026-12-14T18:00:00Z");
const now = () => clock;
const later = (n: number) => {
  clock = new Date(clock.getTime() + n * 60_000);
};

const prices = new Map([
  ["hoodie", 80],
  ["sticker", 5],
]);
const getPrices = async (slugs: string[]) => new Map(slugs.filter((s) => prices.has(s)).map((s) => [s, prices.get(s)!]));

const connectedAccountId = "acct_client";
const readerId = "tmr_counter";

/** A Stripe reader and its PaymentIntent, in memory. */
function fakeReader(initial: Partial<ReaderPaymentState> = {}) {
  let state: ReaderPaymentState = { status: "waiting", failureMessage: null, ...initial };
  let intents = 0;

  return {
    set(next: Partial<ReaderPaymentState>) {
      state = { ...state, ...next };
    },
    createPayment: vi.fn(async (_args: Parameters<ReaderGateway["createPayment"]>[0]) => {
      intents += 1;

      return { id: `pi_reader_${intents}` };
    }),
    collect: vi.fn(async (_args: Parameters<ReaderGateway["collect"]>[0]) => {
      state = { status: "waiting", failureMessage: null };
    }),
    review: vi.fn(async (_args: Parameters<ReaderGateway["review"]>[0]) => {
      state = { status: "reviewing", failureMessage: null };
    }),
    get: vi.fn(async (_args: Parameters<ReaderGateway["get"]>[0]) => state),
    showCart: vi.fn(async (_args: Parameters<ReaderGateway["showCart"]>[0]) => "shown" as const),
    clearCart: vi.fn(async (_readerId: string) => {}),
    cancel: vi.fn(async (_args: Parameters<ReaderGateway["cancel"]>[0]) => {
      if (state.status !== "succeeded") state = { status: "canceled", failureMessage: null };

      return state;
    }),
  } satisfies ReaderGateway & { set: unknown };
}

let ids: Record<string, string>;

beforeEach(async () => {
  clock = new Date("2026-12-14T18:00:00Z");
  await resetDb(db);
  const hoodie = await seedProduct(db, { slug: "hoodie", stock: { "HOODIE-M": 1, "HOODIE-L": 5 } });
  const sticker = await seedProduct(db, { slug: "sticker", stock: { "STICKER-Default": 10 } });

  ids = { ...hoodie.variantIds, ...sticker.variantIds };
});

afterAll(async () => {
  await db.$disconnect();
});

async function stockOf(variantId: string) {
  return (await db.productVariant.findUniqueOrThrow({ where: { id: variantId } })).stock;
}

const hoodieAndSticker = () => ({
  readerId,
  lines: [
    { variantId: ids["HOODIE-M"], quantity: 1 },
    { variantId: ids["STICKER-Default"], quantity: 1 },
  ],
});

function deps(reader = fakeReader()) {
  return { db, getPrices, now, connectedAccountId, reader };
}

describe("the cart on the reader while a sale is rung up", () => {
  it("shows the items at server prices with the fee, adding up to what Charge will take", async () => {
    const reader = fakeReader();

    await showSaleOnReader(deps(reader), hoodieAndSticker());

    const cart = reader.showCart.mock.calls[0][0];

    expect(cart).toMatchObject({ readerId, serviceFeeCents: 425, totalCents: 8925 });
    expect(cart.lines).toHaveLength(2);
    expect(cart.lines.reduce((sum, line) => sum + line.unitAmountCents * line.quantity, 0) + cart.serviceFeeCents).toBe(8925);

    // The same total the sale will charge
    const sale = await createReaderSale(deps(fakeReader()), hoodieAndSticker());

    expect(sale.totalCents).toBe(cart.totalCents);
  });

  it("saves nothing and holds no stock", async () => {
    await showSaleOnReader(deps(), hoodieAndSticker());

    expect(await db.order.count()).toBe(0);
    expect(await db.stockHold.count()).toBe(0);
  });

  it("clears the reader when the sale is emptied", async () => {
    const reader = fakeReader();

    await showSaleOnReader(deps(reader), { readerId, lines: [] });

    expect(reader.clearCart).toHaveBeenCalledWith(readerId);
    expect(reader.showCart).not.toHaveBeenCalled();
  });

  it("needs a reader", async () => {
    await expect(showSaleOnReader(deps(), { ...hoodieAndSticker(), readerId: "" })).rejects.toMatchObject({ code: "bad_request" });
  });
});

describe("starting a reader sale", () => {
  it("creates a card payment for the exact total, with the fee kept and the rest sent to the client", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), { ...hoodieAndSticker(), soldBy: "Sam" });

    expect(sale).toMatchObject({ totalCents: 8925, serviceFeeCents: 425, soldBy: "Sam", paymentIntentId: "pi_reader_1" });
    expect(reader.createPayment.mock.calls[0][0]).toMatchObject({
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
      amountCents: 8925,
      applicationFeeCents: 425,
      destination: connectedAccountId,
    });
  });

  it("sends the payment straight to the chosen reader", async () => {
    const reader = fakeReader();

    await createReaderSale(deps(reader), hoodieAndSticker());

    expect(reader.collect).toHaveBeenCalledTimes(1);
    expect(reader.collect.mock.calls[0][0]).toEqual({ readerId, paymentIntentId: "pi_reader_1" });
  });

  it("logs how long each step took, to find what makes the reader slow", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});

    await createReaderSale(deps(), hoodieAndSticker());

    const sent = info.mock.calls.map((call) => String(call[0])).find((line) => line.startsWith("[pos] reader.sent"));

    expect(sent).toMatch(/ ms=\d+ ms-sale=\d+ ms-payment=\d+ ms-reader=\d+/);
    info.mockRestore();
  });

  it("saves a PENDING reader order linked to the reader and payment, and holds the stock", async () => {
    const sale = await createReaderSale(deps(), hoodieAndSticker());
    const order = await db.order.findUniqueOrThrow({ where: { id: sale.orderId } });

    expect(order).toMatchObject({
      status: "PENDING",
      channel: "pos",
      paymentMethod: "reader",
      posReaderId: readerId,
      posReaderPaymentIntentId: "pi_reader_1",
      // Only set once paid, so the Stripe webhook's failure path never sees an unpaid sale
      stripePaymentIntentId: null,
    });
    expect(await availableStock(db, [ids["HOODIE-M"]], clock)).toEqual(new Map([[ids["HOODIE-M"], 0]]));
    expect(new Date(sale.holdExpiresAt).getTime() - clock.getTime()).toBe(READER_HOLD_MINUTES * 60_000);
  });

  it("refuses a sale without a reader", async () => {
    await expect(createReaderSale(deps(), { ...hoodieAndSticker(), readerId: "" })).rejects.toMatchObject({
      code: "bad_request",
    });
    expect(await db.order.count()).toBe(0);
  });

  it("cancels the sale and frees the stock when the reader can't take it (offline, busy)", async () => {
    const reader = fakeReader();

    reader.collect.mockRejectedValueOnce(new ReaderUnavailableError("The reader is offline. Check its Wi-Fi."));

    await expect(createReaderSale(deps(reader), hoodieAndSticker())).rejects.toMatchObject({
      code: "reader_unavailable",
      message: "The reader is offline. Check its Wi-Fi.",
    });
    expect(reader.cancel).toHaveBeenCalled();
    expect(await db.stockHold.count()).toBe(0);
    expect(await db.order.count({ where: { status: "PENDING" } })).toBe(0);
  });

  it("frees the stock when Stripe can't create the payment", async () => {
    const reader = fakeReader();

    reader.createPayment.mockRejectedValueOnce(new Error("Stripe down"));

    await expect(createReaderSale(deps(reader), hoodieAndSticker())).rejects.toMatchObject({ code: "reader_failed" });
    expect(await db.stockHold.count()).toBe(0);
    expect(reader.collect).not.toHaveBeenCalled();
  });
});

describe("the POS screen checking a reader sale", () => {
  it("waits while the reader is collecting", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
    expect(reader.get).toHaveBeenCalledWith({ readerId, paymentIntentId: "pi_reader_1" });
  });

  it("takes the stock, releases the hold and links the payment once the card is approved", async () => {
    const reader = fakeReader();
    const onPaid = vi.fn(async () => {});
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "succeeded" });

    expect(await checkReaderSale({ ...deps(reader), onPaid }, sale.orderId)).toEqual({ status: "paid" });
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "PROCESSING",
      stripePaymentIntentId: "pi_reader_1",
    });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
    expect(await db.stockHold.count()).toBe(0);
    expect(onPaid).toHaveBeenCalledWith(sale.orderId);
    // Logged, so the web checkout path of the Stripe webhook skips this payment
    expect(await db.webhookLog.findUnique({ where: { paymentIntentId: "pi_reader_1" } })).toMatchObject({
      orderId: sale.orderId,
    });
  });

  it("shows why the card was declined and keeps the sale open to try again", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "failed", failureMessage: "Your card was declined." });

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({
      status: "failed",
      message: "Your card was declined.",
    });
    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
    expect(await db.stockHold.count()).toBe(2);
  });

  it("cancels the payment and frees the stock when the hold runs out unpaid", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    later(READER_HOLD_MINUTES + 1);

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "expired" });
    expect(reader.cancel).toHaveBeenCalledWith({ readerId, paymentIntentId: "pi_reader_1" });
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect(await db.stockHold.count()).toBe(0);
  });

  it("still records a payment approved just as the hold ran out", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    later(READER_HOLD_MINUTES + 1);
    reader.cancel.mockImplementationOnce(async () => ({ status: "succeeded", failureMessage: null }));

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "paid" });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("doesn't ask Stripe again once the sale is paid or cancelled", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "succeeded" });
    await checkReaderSale(deps(reader), sale.orderId);
    reader.get.mockClear();

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "paid" });
    expect(reader.get).not.toHaveBeenCalled();
  });

  it("is completed from the Stripe webhook by the payment's POS metadata", async () => {
    const sale = await createReaderSale(deps(), hoodieAndSticker());

    expect(
      await handlePosPaymentIntent({ db }, { id: "pi_reader_1", metadata: { channel: "pos", pos_order_id: sale.orderId } }),
    ).toBe(true);
    expect((await getSale(db, sale.orderId)).status).toBe("PROCESSING");
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
  });

  it("ignores a webhook payment that isn't the one sent to the reader", async () => {
    const sale = await createReaderSale(deps(), hoodieAndSticker());

    await handlePosPaymentIntent({ db }, { id: "pi_other", metadata: { channel: "pos", pos_order_id: sale.orderId } });

    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
    expect(await stockOf(ids["STICKER-Default"])).toBe(10);
  });

  it("counts the payment once when both the webhook and the screen report it", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "succeeded" });
    await Promise.all([
      checkReaderSale(deps(reader), sale.orderId),
      handlePosPaymentIntent({ db }, { id: "pi_reader_1", metadata: { channel: "pos", pos_order_id: sale.orderId } }),
    ]);

    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
  });
});

describe("trying a declined reader sale again", () => {
  it("asks the reader to collect the same payment again and extends the hold", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "failed", failureMessage: "Your card was declined." });
    later(5);

    expect(await retryReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
    expect(reader.collect).toHaveBeenCalledTimes(2);
    expect(reader.collect.mock.calls[1][0]).toMatchObject({ readerId, paymentIntentId: "pi_reader_1" });
    expect(reader.createPayment).toHaveBeenCalledTimes(1);

    const hold = await db.stockHold.findFirstOrThrow({ where: { orderId: sale.orderId } });

    expect(hold.expiresAt.getTime() - clock.getTime()).toBe(READER_HOLD_MINUTES * 60_000);
  });

  it("records the payment instead if it went through after all", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "succeeded" });

    expect(await retryReaderSale(deps(reader), sale.orderId)).toEqual({ status: "paid" });
    expect(reader.collect).toHaveBeenCalledTimes(1);
  });

  it("can't retry once the hold has run out", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "failed", failureMessage: "Your card was declined." });
    later(READER_HOLD_MINUTES + 1);

    expect(await retryReaderSale(deps(reader), sale.orderId)).toEqual({ status: "expired" });
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
  });

  it("reports a reader that went offline, keeping the sale", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "failed", failureMessage: "Your card was declined." });
    reader.collect.mockRejectedValueOnce(new ReaderUnavailableError("The reader is offline. Check its Wi-Fi."));

    await expect(retryReaderSale(deps(reader), sale.orderId)).rejects.toMatchObject({ code: "reader_unavailable" });
    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
  });
});

describe("the customer reviewing the order on the reader", () => {
  const reviewed = (reader = fakeReader()) => createReaderSale(deps(reader), { ...hoodieAndSticker(), review: true });

  it("shows the order with a Pay button instead of asking for the card", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    expect(reader.collect).not.toHaveBeenCalled();
    expect(reader.review).toHaveBeenCalledTimes(1);
    const screen = reader.review.mock.calls[0][0];

    expect(screen).toMatchObject({ readerId, paymentIntentId: "pi_reader_1", orderId: sale.orderId, payLabel: "Pay $89.25" });
    expect(screen.description).toContain("Total  $89.25");
    expect(screen.description.split("\n")).toHaveLength(7); // 2 items, blank, subtotal, fee, blank, total
    // Linked and holding stock like any reader sale
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "PENDING",
      posReaderId: readerId,
      posReaderPaymentIntentId: "pi_reader_1",
    });
    expect(await db.stockHold.count()).toBe(2);
  });

  it("waits while the customer reads it", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "reviewing" });
  });

  it("asks for the card as soon as the customer taps Pay", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    reader.set({ status: "approved" });

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
    expect(reader.collect).toHaveBeenCalledWith({ readerId, paymentIntentId: "pi_reader_1" });
    // The next check just waits for the card
    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
    expect(reader.collect).toHaveBeenCalledTimes(1);
  });

  it("doesn't fail when two screens both see Pay and the reader is already asking for the card", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    reader.set({ status: "approved" });
    reader.collect.mockImplementationOnce(async () => {
      reader.set({ status: "waiting" });
      throw new ReaderUnavailableError("The reader is busy with another payment.");
    });

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
  });

  it("cancels the sale and frees the stock when the customer taps Cancel", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    reader.set({ status: "declined" });

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({
      status: "declined",
      message: "The customer tapped Cancel on the reader. Change the order if needed and review again.",
    });
    expect(reader.cancel).toHaveBeenCalledWith({ readerId, paymentIntentId: "pi_reader_1" });
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect(await db.stockHold.count()).toBe(0);
    expect((await availableStock(db, [ids["HOODIE-M"]], now())).get(ids["HOODIE-M"])).toBe(1);
  });

  it("offers to show the review again when the customer didn't answer, keeping the sale", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    reader.set({ status: "failed", stage: "review", failureMessage: "The customer didn't tap Pay within 2 minutes." });

    expect(await checkReaderSale(deps(reader), sale.orderId)).toEqual({
      status: "failed",
      stage: "review",
      message: "The customer didn't tap Pay within 2 minutes.",
    });

    later(5);
    expect(await retryReaderSale(deps(reader), sale.orderId)).toEqual({ status: "reviewing" });
    expect(reader.review).toHaveBeenCalledTimes(2);
    expect(reader.collect).not.toHaveBeenCalled();
    // The same order, rebuilt from the saved sale
    expect(reader.review.mock.calls[1][0]).toEqual(reader.review.mock.calls[0][0]);
    const hold = await db.stockHold.findFirstOrThrow();

    expect(hold.expiresAt.getTime()).toBe(clock.getTime() + READER_HOLD_MINUTES * 60_000);
  });

  it("a declined card after Pay is retried with the card prompt, not the review", async () => {
    const reader = fakeReader();
    const sale = await reviewed(reader);

    reader.set({ status: "failed", failureMessage: "Your card was declined." });

    expect(await retryReaderSale(deps(reader), sale.orderId)).toEqual({ status: "waiting" });
    expect(reader.collect).toHaveBeenCalledTimes(1);
    expect(reader.review).toHaveBeenCalledTimes(1);
  });
});

describe("cancelling a reader sale", () => {
  it("stops the reader, cancels the payment and frees the stock", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    await cancelReaderSale(deps(reader), sale.orderId);

    expect(reader.cancel).toHaveBeenCalledWith({ readerId, paymentIntentId: "pi_reader_1" });
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect(await db.stockHold.count()).toBe(0);
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
  });

  it("keeps the sale and says so when the customer had just paid", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.set({ status: "succeeded" });

    await expect(cancelReaderSale(deps(reader), sale.orderId)).rejects.toMatchObject({ code: "already_paid" });
    expect((await getSale(db, sale.orderId)).status).toBe("PROCESSING");
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("doesn't cancel while the card is still being approved", async () => {
    const reader = fakeReader();
    const sale = await createReaderSale(deps(reader), hoodieAndSticker());

    reader.cancel.mockImplementationOnce(async () => ({ status: "waiting", failureMessage: null }));

    await expect(cancelReaderSale(deps(reader), sale.orderId)).rejects.toMatchObject({ code: "reader_busy" });
    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
  });
});
