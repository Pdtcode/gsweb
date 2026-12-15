import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { availableStock } from "@/lib/pos/stock-holds";
import { getSale, refundStripeAppSale, type PaymentGateway } from "@/lib/pos/sales";
import {
  cancelQrSale,
  checkQrSale,
  completeQrSale,
  createQrSale,
  handlePosPaymentIntent,
  openQrPayment,
  qrPaymentStatus,
  QR_CHECKOUT_MINUTES,
  QR_HOLD_MINUTES,
  type CheckoutGateway,
  type CheckoutState,
} from "@/lib/pos/qr";

const db = createTestDb();

let clock = new Date("2026-12-12T18:00:00Z");
const now = () => clock;
const minutes = (n: number) => new Date(clock.getTime() + n * 60_000);

const prices = new Map([
  ["hoodie", 80],
  ["sticker", 5],
]);
const getPrices = async (slugs: string[]) => new Map(slugs.filter((s) => prices.has(s)).map((s) => [s, prices.get(s)!]));

const connectedAccountId = "acct_client";
const siteUrl = "https://shop.test";

function fakeCheckout(state: Partial<CheckoutState> = {}) {
  let pages = 0;
  // Our own pay page (custom-mode session): no Stripe URL, a client secret instead
  let current: CheckoutState = { status: "open", paid: false, paymentIntentId: null, url: null, clientSecret: "cs_1_secret", ...state };

  return {
    set(next: Partial<CheckoutState>) {
      current = { ...current, ...next };
    },
    // Each page gets its own id, like Stripe: cs_1, cs_2, …
    create: vi.fn(async (_args: Parameters<CheckoutGateway["create"]>[0]) => {
      pages += 1;

      return { id: `cs_${pages}`, url: null, clientSecret: `cs_${pages}_secret` };
    }),
    get: vi.fn(async (_id: string) => current),
    expire: vi.fn(async (_id: string) => {
      if (current.status === "open") current = { ...current, status: "expired", url: null, clientSecret: null };

      return current;
    }),
  } satisfies CheckoutGateway & { set: unknown };
}

let ids: Record<string, string>;

beforeEach(async () => {
  clock = new Date("2026-12-12T18:00:00Z");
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
  lines: [
    { variantId: ids["HOODIE-M"], quantity: 1 },
    { variantId: ids["STICKER-Default"], quantity: 1 },
  ],
});

function deps(checkout = fakeCheckout()) {
  return { db, getPrices, now, connectedAccountId, checkout, siteUrl };
}

describe("starting a QR sale", () => {
  it("creates a Stripe Checkout page for the exact total, with the fee kept and the rest sent to the client", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), { ...hoodieAndSticker(), soldBy: "Sam" });

    expect(sale.soldBy).toBe("Sam");
    // The QR code holds a short link on our site, so it stays easy to scan
    expect(sale).toMatchObject({ totalCents: 8925, serviceFeeCents: 425, payUrl: `https://shop.test/pos/pay/${sale.orderId}` });
    expect(sale.qrDataUrl).toMatch(/^data:image\/svg\+xml;base64,/);

    const args = checkout.create.mock.calls[0][0];

    expect(args).toMatchObject({
      orderId: sale.orderId,
      orderNumber: sale.orderNumber,
      serviceFeeCents: 425,
      applicationFeeCents: 425,
      destination: connectedAccountId,
      successUrl: "https://shop.test/pos/thanks",
    });
    // Line items plus the fee add up to the total the customer is charged
    const lineTotal = args.lines.reduce((sum, line) => sum + line.unitAmountCents * line.quantity, 0);

    expect(lineTotal + args.serviceFeeCents).toBe(8925);
    expect(args.lines.map((line) => line.name)).toEqual(expect.arrayContaining([expect.stringContaining("hoodie")]));
    expect(args.expiresAt.getTime() - clock.getTime()).toBe(QR_CHECKOUT_MINUTES * 60_000);
  });

  it("saves a PENDING QR order and holds the stock until after the Checkout page expires", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());
    const order = await db.order.findUniqueOrThrow({ where: { id: sale.orderId } });

    expect(order).toMatchObject({ status: "PENDING", channel: "pos", paymentMethod: "qr", stripeCheckoutSessionId: "cs_1" });
    expect(await availableStock(db, [ids["HOODIE-M"]], clock)).toEqual(new Map([[ids["HOODIE-M"], 0]]));
    expect(QR_HOLD_MINUTES).toBeGreaterThan(QR_CHECKOUT_MINUTES);
    expect(new Date(sale.holdExpiresAt).getTime() - clock.getTime()).toBe(QR_HOLD_MINUTES * 60_000);
  });

  it("releases the stock and saves no live sale when Stripe can't create the page", async () => {
    const checkout = fakeCheckout();

    checkout.create.mockRejectedValueOnce(new Error("Stripe down"));

    await expect(createQrSale(deps(checkout), hoodieAndSticker())).rejects.toMatchObject({ code: "checkout_failed" });
    expect(await db.stockHold.count()).toBe(0);
    expect(await db.order.count({ where: { status: "PENDING" } })).toBe(0);
  });
});

describe("a QR sale being paid", () => {
  it("takes the stock, releases the hold and links the payment", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());
    const onPaid = vi.fn(async () => {});

    expect(await completeQrSale({ db, onPaid }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" })).toBe("paid");

    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({
      status: "PROCESSING",
      stripePaymentIntentId: "pi_qr_1",
    });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
    expect(await db.stockHold.count()).toBe(0);
    expect(onPaid).toHaveBeenCalledWith(sale.orderId);
  });

  it("counts the payment once when both the webhook and the screen report it", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    const results = await Promise.all([
      completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" }),
      completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" }),
    ]);

    expect(results.sort()).toEqual(["already_paid", "paid"]);
    expect(await stockOf(ids["STICKER-Default"])).toBe(9);
  });

  it("logs the payment so the web checkout path of the Stripe webhook skips it", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" });

    expect(await db.webhookLog.findUnique({ where: { paymentIntentId: "pi_qr_1" } })).toMatchObject({ orderId: sale.orderId });
  });

  it("is completed from the Stripe webhook by the payment's POS metadata, and ignores web payments", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    expect(await handlePosPaymentIntent({ db }, { id: "pi_web", metadata: { user_id: "u1" } })).toBe(false);
    expect(
      await handlePosPaymentIntent({ db }, { id: "pi_qr_1", metadata: { channel: "pos", pos_order_id: sale.orderId } }),
    ).toBe(true);
    expect((await getSale(db, sale.orderId)).status).toBe("PROCESSING");
  });
});

describe("the POS screen checking a QR sale", () => {
  it("waits while the page is open, showing the same QR code (our pay page has no Stripe URL)", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    const result = await checkQrSale({ db, checkout, siteUrl }, sale.orderId);

    expect(result).toMatchObject({ status: "waiting", payUrl: `https://shop.test/pos/pay/${sale.orderId}` });
    expect(result.status === "waiting" && result.qrDataUrl).toMatch(/^data:image\/svg\+xml/);
  });

  it("marks the sale paid itself if Stripe says it's paid before the webhook arrives", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    checkout.set({ status: "complete", paid: true, paymentIntentId: "pi_qr_1" });

    expect(await checkQrSale({ db, checkout, siteUrl }, sale.orderId)).toMatchObject({ status: "paid" });
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("doesn't ask Stripe again once the sale is paid", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" });

    expect(await checkQrSale({ db, checkout, siteUrl }, sale.orderId)).toMatchObject({ status: "paid" });
    expect(checkout.get).not.toHaveBeenCalled();
  });

  it("cancels the sale and frees the stock when the page expired unpaid", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    checkout.set({ status: "expired", url: null });

    expect(await checkQrSale({ db, checkout, siteUrl }, sale.orderId)).toMatchObject({ status: "expired" });
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect(await db.stockHold.count()).toBe(0);
  });
});

describe("cancelling a QR sale", () => {
  it("closes the Checkout page first so it can't be paid, then releases the stock", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    await cancelQrSale({ db, checkout }, sale.orderId);

    expect(checkout.expire).toHaveBeenCalledWith("cs_1");
    expect((await getSale(db, sale.orderId)).status).toBe("CANCELLED");
    expect(await db.stockHold.count()).toBe(0);
  });

  it("records the sale as paid instead when the customer paid just before Cancel", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    checkout.set({ status: "complete", paid: true, paymentIntentId: "pi_qr_1" });

    await expect(cancelQrSale({ db, checkout }, sale.orderId)).rejects.toMatchObject({ code: "already_paid" });
    expect((await getSale(db, sale.orderId)).status).toBe("PROCESSING");
    expect(await stockOf(ids["HOODIE-M"])).toBe(0);
  });

  it("keeps the sale open when Stripe can't close the page", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    checkout.expire.mockRejectedValueOnce(new Error("Stripe down"));

    await expect(cancelQrSale({ db, checkout }, sale.orderId)).rejects.toThrow();
    expect((await getSale(db, sale.orderId)).status).toBe("PENDING");
    expect(await db.stockHold.count()).toBe(2);
  });
});

describe("refunding a QR sale", () => {
  it("uses the same refund as Stripe-app sales and restocks", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" });

    const payments = {
      listRecent: vi.fn(),
      transfer: vi.fn(),
      refund: vi.fn(async () => ({ id: "re_1" })),
      reverseTransfers: vi.fn(async () => ({ reversalIds: ["trr_1"] })),
    } satisfies PaymentGateway;

    expect((await refundStripeAppSale({ db, payments, now: () => minutes(5) }, sale.orderId)).status).toBe("refunded");
    expect(payments.reverseTransfers).toHaveBeenCalledWith({ orderId: sale.orderId, orderNumber: sale.orderNumber });
    expect(await stockOf(ids["HOODIE-M"])).toBe(1);
  });
});

describe("the short link in the QR code", () => {
  it("opens our own pay page (Apple Pay / Google Pay first) for the open payment", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    expect(await openQrPayment({ db, checkout }, sale.orderId)).toEqual({
      kind: "pay",
      clientSecret: "cs_1_secret",
      orderNumber: sale.orderNumber,
    });
  });

  it("still forwards a sale started before the pay page existed to Stripe's hosted page", async () => {
    const checkout = fakeCheckout({ url: "https://checkout.stripe.test/c/cs_1", clientSecret: null });
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    expect(await openQrPayment({ db, checkout }, sale.orderId)).toEqual({
      kind: "redirect",
      url: "https://checkout.stripe.test/c/cs_1",
    });
  });

  it("shows paid for a paid sale and closed for a cancelled or unknown one", async () => {
    const checkout = fakeCheckout();
    const paid = await createQrSale(deps(checkout), { lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }] });

    await completeQrSale({ db }, { orderId: paid.orderId, paymentIntentId: "pi_qr_1" });

    expect(await openQrPayment({ db, checkout }, paid.orderId)).toEqual({ kind: "paid" });
    expect(await openQrPayment({ db, checkout }, "00000000-0000-0000-0000-000000000000")).toEqual({ kind: "closed" });
    expect(await openQrPayment({ db, checkout }, "not-a-uuid")).toEqual({ kind: "closed" });

    const cancelled = await createQrSale(deps(checkout), { lines: [{ variantId: ids["STICKER-Default"], quantity: 1 }] });

    await cancelQrSale({ db, checkout }, cancelled.orderId);
    expect(await openQrPayment({ db, checkout }, cancelled.orderId)).toEqual({ kind: "closed" });
  });
});

describe("the customer's pay page watching the sale", () => {
  it("stays open while the sale waits for payment", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    expect(await qrPaymentStatus({ db, now }, sale.orderId)).toBe("open");
  });

  it("closes as soon as staff cancel the sale", async () => {
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    await cancelQrSale({ db, checkout }, sale.orderId);

    expect(await qrPaymentStatus({ db, now }, sale.orderId)).toBe("closed");
  });

  it("says paid once the sale is paid, wherever that was noticed", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" });

    expect(await qrPaymentStatus({ db, now }, sale.orderId)).toBe("paid");
  });

  it("closes when the payment window has run out, even if the POS screen was closed", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    clock = new Date(clock.getTime() + (QR_HOLD_MINUTES + 1) * 60_000);

    expect(await qrPaymentStatus({ db, now }, sale.orderId)).toBe("closed");
  });

  it("closes for unknown or malformed links", async () => {
    expect(await qrPaymentStatus({ db, now }, "00000000-0000-0000-0000-000000000000")).toBe("closed");
    expect(await qrPaymentStatus({ db, now }, "not-a-uuid")).toBe("closed");
  });
});

describe("the step log (Netlify function logs)", () => {
  function captureLog() {
    const lines: string[] = [];
    const record = (line: unknown) => {
      if (typeof line === "string" && line.startsWith("[pos] ")) lines.push(line);
    };

    vi.spyOn(console, "info").mockImplementation(record);
    vi.spyOn(console, "error").mockImplementation(record);

    return lines;
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("writes one line per step of a paid sale, each with the order number", async () => {
    const lines = captureLog();
    const checkout = fakeCheckout();
    const sale = await createQrSale(deps(checkout), { ...hoodieAndSticker(), soldBy: "Sam" });

    await openQrPayment({ db, checkout }, sale.orderId);
    await handlePosPaymentIntent({ db }, { id: "pi_qr_1", metadata: { channel: "pos", pos_order_id: sale.orderId } });
    checkout.set({ status: "complete", paid: true, paymentIntentId: "pi_qr_1" });
    await checkQrSale({ db, checkout, siteUrl }, sale.orderId);

    expect(lines).toEqual([
      `[pos] sale.started order=${sale.orderNumber} method=qr total=89.25 items=2 by=Sam hold=${QR_HOLD_MINUTES}m`,
      `[pos] qr.page-created order=${sale.orderNumber} session=cs_1`,
      `[pos] pay-page.opened order=${sale.orderNumber} result=pay`,
      `[pos] paid order=${sale.orderNumber} via=webhook payment=pi_qr_1`,
    ]);
  });

  it("notes a payment reported a second time, without counting it again", async () => {
    const sale = await createQrSale(deps(), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1", via: "webhook" });

    const lines = captureLog();

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1", via: "screen" });

    expect(lines).toEqual([`[pos] paid.already order=${sale.orderNumber} via=screen payment=pi_qr_1`]);
  });

  it("says why a sale was cancelled", async () => {
    const checkout = fakeCheckout();
    const staff = await createQrSale(deps(checkout), hoodieAndSticker());
    const lines = captureLog();

    await cancelQrSale({ db, checkout }, staff.orderId);

    expect(lines).toEqual([`[pos] cancelled order=${staff.orderNumber} reason=staff`]);

    lines.length = 0;
    const expired = await createQrSale(deps(checkout), { lines: [{ variantId: ids["HOODIE-L"], quantity: 1 }] });

    checkout.set({ status: "expired" });
    lines.length = 0;
    await checkQrSale({ db, checkout, siteUrl }, expired.orderId);

    expect(lines).toEqual([`[pos] cancelled order=${expired.orderNumber} reason=expired`]);
  });

  it("logs a failed page with Stripe's reason, and a refund", async () => {
    const lines = captureLog();
    const checkout = fakeCheckout();

    checkout.create.mockRejectedValueOnce(new Error("Stripe down"));
    await expect(createQrSale(deps(checkout), hoodieAndSticker())).rejects.toMatchObject({ code: "checkout_failed" });

    expect(lines[1]).toMatch(/^\[pos\] cancelled order=\S+ reason=failed$/);
    expect(lines[2]).toMatch(/^\[pos\] qr.page-failed order=\S+ error="Stripe down"$/);

    const sale = await createQrSale(deps(checkout), hoodieAndSticker());

    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_qr_1" });

    const payments = {
      listRecent: vi.fn(),
      transfer: vi.fn(),
      refund: vi.fn(async () => ({ id: "re_1" })),
      reverseTransfers: vi.fn(async () => ({ reversalIds: ["trr_1"] })),
    } satisfies PaymentGateway;

    lines.length = 0;
    await refundStripeAppSale({ db, payments, now: () => minutes(5) }, sale.orderId);

    expect(lines).toEqual([`[pos] refunded order=${sale.orderNumber} refund=re_1 restocked=true`]);
  });
});
