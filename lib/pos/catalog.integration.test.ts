import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { getPosCatalog } from "@/lib/pos/catalog";
import { createStripeAppSale } from "@/lib/pos/sales";

const db = createTestDb();
const now = () => new Date("2026-12-11T18:00:00Z");
const getPrices = async () => new Map([["hoodie", 80]]);

beforeEach(async () => {
  await resetDb(db);
  await seedProduct(db, { slug: "hoodie", name: "Hoodie", stock: { "HOODIE-M": 2, "HOODIE-L": 0 } });
  await seedProduct(db, { slug: "unpriced", stock: { "U-M": 5 } });
  await seedProduct(db, { slug: "retired", stock: { "R-M": 5 }, isActive: false });
});

afterAll(async () => {
  await db.$disconnect();
});

describe("POS catalog", () => {
  it("lists live, priced products with their variants and Sanity price", async () => {
    const catalog = await getPosCatalog({ db, getPrices, now });

    expect(catalog.map((p) => p.slug)).toEqual(["hoodie"]);
    expect(catalog[0]).toMatchObject({ name: "Hoodie", priceCents: 8000, image: "https://cdn.example/hoodie.jpg" });
    expect(catalog[0].variants.map((v) => [v.sku, v.available])).toEqual([
      // Size order: M before L
      ["HOODIE-M", 2],
      ["HOODIE-L", 0],
    ]);
  });

  it("shows available stock, after holds from other sales", async () => {
    const { variantIds } = { variantIds: (await getPosCatalog({ db, getPrices, now }))[0].variants };
    const medium = variantIds.find((v) => v.sku === "HOODIE-M")!;

    await createStripeAppSale({ db, getPrices, now }, { lines: [{ variantId: medium.variantId, quantity: 1 }] });

    const after = (await getPosCatalog({ db, getPrices, now }))[0].variants.find((v) => v.sku === "HOODIE-M");

    expect(after?.available).toBe(1);
  });
});
