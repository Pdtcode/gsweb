import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb, seedProduct, testDatabaseUrl } from "@/test/db";

// The route uses the app's Prisma client, which reads DATABASE_URL on import
const url = testDatabaseUrl();
const db = createTestDb();

process.env.DATABASE_URL = url;
process.env.DIRECT_URL = url;

const { POST } = await import("@/app/api/validate-inventory/route");

let variantId: string;
let orderId: string;

beforeEach(async () => {
  await resetDb(db);
  ({ variantIds: { "CAP-Default": variantId } } = await seedProduct(db, { slug: "cap", stock: { "CAP-Default": 1 } }));
  const user = await db.user.create({ data: { email: "walkin@pos.local" } });

  orderId = (await db.order.create({ data: { orderNumber: "POS-X", userId: user.id, total: 21 } })).id;
});

afterAll(async () => {
  await db.$disconnect();
});

const check = async () => {
  const res = await POST(
    new Request("http://test/api/validate-inventory", {
      method: "POST",
      body: JSON.stringify({ items: [{ productId: "cap", variantId, quantity: 1 }] }),
    }) as any,
  );

  return res.json();
};

describe("web checkout stock check", () => {
  it("treats stock held by a POS sale as unavailable", async () => {
    await db.stockHold.create({ data: { variantId, orderId, quantity: 1, expiresAt: new Date(Date.now() + 600_000) } });

    const body = await check();

    expect(body.valid).toBe(false);
    expect(body.items[0].availableStock).toBe(0);
  });

  it("sells the item again once the hold has expired", async () => {
    await db.stockHold.create({ data: { variantId, orderId, quantity: 1, expiresAt: new Date(Date.now() - 1000) } });

    expect((await check()).valid).toBe(true);
  });
});
