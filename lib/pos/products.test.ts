import { describe, expect, it } from "vitest";

import { planNewProduct, slugify } from "@/lib/pos/products";
import { parseOption } from "@/lib/variant-options";

/** What the product sync would make of the planned Sanity doc's variants. */
function syncedVariants(doc: ReturnType<typeof planNewProduct>["sanityDoc"]) {
  if (!doc.variants) return [{ sku: doc.sku, size: "Default", color: null, quantity: doc.totalInventory }];

  return doc.variants.flatMap((variant) =>
    (variant.inventory ?? []).map((item) => ({ sku: item.sku, quantity: item.quantity, ...parseOption(variant.name, item.option) })),
  );
}

const hoodie = {
  name: "Tour Hoodie",
  priceCents: 6500,
  variants: [
    { color: "Black", size: "Medium", stock: 4 },
    { color: "Black", size: "Large", stock: 2 },
    { color: "Cream", size: "Medium", stock: 0 },
  ],
};

describe("planning a product made in the POS", () => {
  it("builds the Sanity product hidden from the website, live, with its price", () => {
    const { sanityDoc } = planNewProduct(hoodie);

    expect(sanityDoc).toMatchObject({
      _type: "product",
      name: "Tour Hoodie",
      slug: { _type: "slug", current: "tour-hoodie" },
      price: 65,
      isActive: true,
      inStock: true,
      // POS only at first, like the "POS test item": shown online later from the Studio
      dropExclusive: true,
    });
  });

  it("stores colour + size variants the way the Studio does, so the product sync reads them back the same", () => {
    const plan = planNewProduct(hoodie);

    expect(plan.sanityDoc.variants?.map((v) => [v.name, v.options])).toEqual([
      ["Color", ["Black", "Cream"]],
      ["Size", ["Medium", "Large"]],
    ]);
    expect(plan.variants).toEqual([
      { sku: "TOUR-BLACK-M", color: "Black", size: "Medium", stock: 4 },
      { sku: "TOUR-BLACK-L", color: "Black", size: "Large", stock: 2 },
      { sku: "TOUR-CREAM-M", color: "Cream", size: "Medium", stock: 0 },
    ]);
    // The webhook re-syncs the product after it's created: it must find the same variants
    expect(syncedVariants(plan.sanityDoc)).toEqual(
      plan.variants.map((v) => ({ sku: v.sku, color: v.color, size: v.size, quantity: v.stock })),
    );
  });

  it("handles sizes only, colours only and a single item the same way", () => {
    for (const input of [
      { name: "Cap", priceCents: 2500, variants: [{ size: "S/M", stock: 3 }, { size: "L/XL", stock: 1 }] },
      { name: "Tote", priceCents: 2000, variants: [{ color: "Natural", stock: 5 }, { color: "Black", stock: 2 }] },
      { name: "Sticker pack", priceCents: 500, variants: [{ stock: 40 }] },
    ]) {
      const plan = planNewProduct(input);

      expect(syncedVariants(plan.sanityDoc)).toEqual(
        plan.variants.map((v) => ({ sku: v.sku, color: v.color, size: v.size, quantity: v.stock })),
      );
    }

    expect(planNewProduct({ name: "Sticker pack", priceCents: 500, variants: [{ stock: 40 }] }).variants).toEqual([
      { sku: "STIC", color: null, size: "Default", stock: 40 },
    ]);
  });

  it("gives every variant a unique Sanity key", () => {
    const doc = planNewProduct(hoodie).sanityDoc;
    const keys = [
      ...(doc.variants ?? []).map((v) => v._key),
      ...(doc.variants ?? []).flatMap((v) => (v.inventory ?? []).map((i) => i._key)),
    ];

    expect(new Set(keys).size).toBe(keys.length);
  });

  it("adds a number to the SKUs when that SKU prefix is already used", () => {
    expect(planNewProduct(hoodie, { skuSuffix: 2 }).variants[0].sku).toBe("TOUR2-BLACK-M");
  });

  it("refuses what the store couldn't sell or the sync would misread", () => {
    const bad = [
      { ...hoodie, name: " " },
      { ...hoodie, priceCents: 0 },
      { ...hoodie, priceCents: 12.5 },
      { ...hoodie, variants: [] },
      { ...hoodie, variants: [{ color: "Black", size: "M", stock: -1 }] },
      { ...hoodie, variants: [{ color: "Black", size: "M", stock: 1.5 }] },
      // The sync reads the first word as the colour: "Light Blue Medium" would become Light / Blue Medium
      { ...hoodie, variants: [{ color: "Light Blue", size: "M", stock: 1 }] },
      // Some variants with a colour and some without
      { ...hoodie, variants: [{ color: "Black", size: "M", stock: 1 }, { size: "L", stock: 1 }] },
      // The same variant twice
      { ...hoodie, variants: [{ color: "Black", size: "M", stock: 1 }, { color: "black", size: "M", stock: 2 }] },
      // Two "single item" rows
      { ...hoodie, variants: [{ stock: 1 }, { stock: 2 }] },
    ];

    for (const input of bad) {
      expect(() => planNewProduct(input), JSON.stringify(input)).toThrow(expect.objectContaining({ code: "bad_request" }));
    }
  });

  it("accepts hyphenated colours", () => {
    expect(planNewProduct({ ...hoodie, variants: [{ color: "Light-Blue", size: "M", stock: 1 }] }).variants[0]).toMatchObject({
      color: "Light-Blue",
      sku: "TOUR-LIGHTBLUE-M",
    });
  });
});

describe("product slugs", () => {
  it("makes a clean, short web address from the name", () => {
    expect(slugify("  Grail Seekers × Han Jan: Collab Tee!! ")).toBe("grail-seekers-han-jan-collab-tee");
    expect(slugify("Ünïcode Café")).toBe("unicode-cafe");
  });
});
