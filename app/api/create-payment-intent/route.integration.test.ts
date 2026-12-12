import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct, testDatabaseUrl } from "@/test/db";

// Everything outside the database is faked: Sanity (prices, retired check,
// Spend & Save) and Stripe. Only the stock check is under test here.
const createPaymentIntent = vi.hoisted(() => vi.fn());

vi.mock("stripe", () => {
  class StripeInvalidRequestError extends Error {}
  class Stripe {
    static errors = { StripeInvalidRequestError };
    paymentIntents = { create: createPaymentIntent };
  }

  return { default: Stripe };
});
vi.mock("@/sanity/lib/client", () => ({ client: { fetch: vi.fn(async () => []) } }));
vi.mock("@/lib/checkout-pricing-server", () => ({
  getProductPrices: vi.fn(async () => new Map([["cap", 20]])),
  getPromoCode: vi.fn(async () => null),
}));
vi.mock("@/lib/spend-campaign-server", () => ({ getSpendCampaign: vi.fn(async () => null) }));

const url = testDatabaseUrl();
const db = createTestDb();

process.env.DATABASE_URL = url;
process.env.DIRECT_URL = url;
process.env.STRIPE_SECRET_KEY = "sk_test_not_used";
delete process.env.STRIPE_CONNECTED_ACCOUNT_ID;

const { POST } = await import("@/app/api/create-payment-intent/route");

let capVariant: string;
let orderId: string;

beforeEach(async () => {
  await resetDb(db);
  createPaymentIntent.mockReset();
  createPaymentIntent.mockImplementation(async () => ({ id: `pi_test_${Date.now()}`, client_secret: "secret_test" }));
  ({ variantIds: { "CAP-Default": capVariant } } = await seedProduct(db, { slug: "cap", name: "Cap", stock: { "CAP-Default": 1 } }));
  const user = await db.user.create({ data: { email: "walkin@pos.local" } });

  orderId = (await db.order.create({ data: { orderNumber: "POS-C", userId: user.id, total: 21 } })).id;
});

afterAll(async () => {
  await db.$disconnect();
});

const checkout = () =>
  POST(
    new Request("http://test/api/create-payment-intent", {
      method: "POST",
      body: JSON.stringify({
        items: [{ id: "cap", name: "Cap", price: 20, quantity: 1, variantId: "CAP-Default" }],
        deliveryMethod: "inperson",
        metadata: { customer_name: "Test Buyer", customer_email: "buyer@gmail.com" },
      }),
    }),
  );

const holdCap = (msFromNow: number) =>
  db.stockHold.create({
    data: { variantId: capVariant, orderId, quantity: 1, expiresAt: new Date(Date.now() + msFromNow) },
  });

describe("web checkout (create-payment-intent) and POS stock holds", () => {
  it("refuses to charge for the last unit while a POS sale holds it", async () => {
    await holdCap(600_000);

    const res = await checkout();
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.stockIssues[0]).toMatchObject({ availableStock: 0, requestedQuantity: 1 });
    expect(createPaymentIntent).not.toHaveBeenCalled();
  });

  it("charges normally once the hold has expired", async () => {
    await holdCap(-1000);

    const res = await checkout();

    expect(res.status).toBe(200);
    expect(createPaymentIntent).toHaveBeenCalledTimes(1);
  });
});
