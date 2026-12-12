import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct, testDatabaseUrl } from "@/test/db";

// Bundles read Sanity through this client; the test supplies the bundle doc
const sanityFetch = vi.hoisted(() => vi.fn());

vi.mock("@/sanity/lib/client", () => ({ client: { fetch: sanityFetch } }));

// lib/bundles uses the app's Prisma client, which reads DATABASE_URL on import
const url = testDatabaseUrl();
const db = createTestDb();

process.env.DATABASE_URL = url;
process.env.DIRECT_URL = url;

const { resolveBundle, validateAndExpandBundle } = await import("@/lib/bundles");

const rawBundle = {
  _id: "bundle-1",
  _type: "bundleDeal" as const,
  name: "Tee + Cap",
  slug: { current: "tee-cap" },
  bundlePrice: 50,
  items: [
    { quantity: 1, product: { _id: "sanity-tee", name: "Tee", slug: "tee", price: 35 } },
    { quantity: 1, product: { _id: "sanity-cap", name: "Cap", slug: "cap", price: 25 } },
  ],
};

const selections = [
  { productId: "sanity-tee", sku: "TEE-M", quantity: 1 },
  { productId: "sanity-cap", sku: "CAP-Default", quantity: 1 },
];

let teeMedium: string;
let orderId: string;

beforeEach(async () => {
  await resetDb(db);
  ({ variantIds: { "TEE-M": teeMedium } } = await seedProduct(db, { slug: "tee", name: "Tee", stock: { "TEE-M": 1 } }));
  await seedProduct(db, { slug: "cap", name: "Cap", stock: { "CAP-Default": 5 } });
  const user = await db.user.create({ data: { email: "walkin@pos.local" } });

  orderId = (await db.order.create({ data: { orderNumber: "POS-B", userId: user.id, total: 35 } })).id;
  sanityFetch.mockResolvedValue(rawBundle);
});

afterAll(async () => {
  await db.$disconnect();
});

const holdTee = (msFromNow: number) =>
  db.stockHold.create({
    data: { variantId: teeMedium, orderId, quantity: 1, expiresAt: new Date(Date.now() + msFromNow) },
  });

describe("bundles and POS stock holds", () => {
  it("shows a component's held stock as unavailable", async () => {
    await holdTee(600_000);

    const bundle = await resolveBundle(rawBundle);
    const tee = bundle!.components.find((c) => c.slug === "tee")!;

    expect(tee.variants.find((v) => v.sku === "TEE-M")?.stock).toBe(0);
  });

  it("refuses a bundle at checkout when a chosen component is held by a POS sale", async () => {
    await holdTee(600_000);

    const result = await validateAndExpandBundle("tee-cap", selections, 1);

    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/Only 0 left of "Tee"/);
  });

  it("sells the bundle again once the hold has expired", async () => {
    await holdTee(-1000);

    expect((await validateAndExpandBundle("tee-cap", selections, 1)).ok).toBe(true);
  });
});
