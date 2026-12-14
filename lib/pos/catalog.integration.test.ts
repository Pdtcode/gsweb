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

describe("colorway photos", () => {
  it("gives each variant the photo tagged with its color in Sanity, sized for the picker", async () => {
    await seedProduct(db, { slug: "tee", name: "Tee", stock: { "TEE-BLK-M": 1, "TEE-WHT-M": 1, "TEE-RED-M": 1 } });
    const variants = await db.productVariant.findMany({ where: { sku: { startsWith: "TEE-" } } });

    for (const [sku, color] of [["TEE-BLK-M", "Black"], ["TEE-WHT-M", "White"], ["TEE-RED-M", "Red"]]) {
      await db.productVariant.update({ where: { id: variants.find((v) => v.sku === sku)!.id }, data: { color } });
    }

    const catalog = await getPosCatalog({
      db,
      getPrices: async () => new Map([["tee", 30]]),
      getColorPhotos: async (slugs) => {
        expect(slugs).toContain("tee");

        return new Map([
          [
            "tee",
            [
              { color: "black ", url: "https://cdn.sanity.io/images/p/d/black.jpg" },
              { color: "White", url: "https://cdn.sanity.io/images/p/d/white-front.jpg" },
              { color: "White", url: "https://cdn.sanity.io/images/p/d/white-back.jpg" },
            ],
          ],
        ]);
      },
      now,
    });
    const tee = catalog.find((p) => p.slug === "tee")!;
    const photo = (color: string) => tee.variants.find((v) => v.color === color)?.image;

    expect(photo("Black")).toBe("https://cdn.sanity.io/images/p/d/black.jpg?w=320&h=320&fit=crop&auto=format&q=70");
    // The first photo of a color is its front
    expect(photo("White")).toBe("https://cdn.sanity.io/images/p/d/white-front.jpg?w=320&h=320&fit=crop&auto=format&q=70");
    // No tagged photo: the picker uses the product's photo
    expect(photo("Red")).toBeNull();
  });

  it("still lists products when the colour photos can't be fetched", async () => {
    const catalog = await getPosCatalog({
      db,
      getPrices,
      getColorPhotos: async () => {
        throw new Error("Sanity down");
      },
      now,
    });

    expect(catalog[0].variants.every((v) => v.image === null)).toBe(true);
  });
});
