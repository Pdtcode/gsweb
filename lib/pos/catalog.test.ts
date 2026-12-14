import { describe, expect, it } from "vitest";

import { compareVariants, posThumbnail } from "@/lib/pos/catalog";

describe("POS product thumbnails", () => {
  it("asks Sanity's image CDN for a small square, in a modern format", () => {
    expect(
      posThumbnail("https://cdn.sanity.io/images/arbp7h2s/production/5eff529d1c1bffc0ee20ae58745416532a188ae1-2100x2100.jpg"),
    ).toBe(
      "https://cdn.sanity.io/images/arbp7h2s/production/5eff529d1c1bffc0ee20ae58745416532a188ae1-2100x2100.jpg?w=320&h=320&fit=crop&auto=format&q=70",
    );
  });

  it("keeps an image that already has size settings, or isn't on Sanity, as it is", () => {
    expect(posThumbnail("https://cdn.sanity.io/images/p/d/a-1x1.jpg?w=100")).toBe("https://cdn.sanity.io/images/p/d/a-1x1.jpg?w=100");
    expect(posThumbnail("https://cdn.example/hoodie.jpg")).toBe("https://cdn.example/hoodie.jpg");
  });

  it("copes with no image or a broken link", () => {
    expect(posThumbnail(null)).toBeNull();
    expect(posThumbnail("not a url")).toBe("not a url");
  });
});

describe("variant order", () => {
  it("puts clothing sizes in size order, not alphabetical", () => {
    const sizes = ["XL", "L", "S", "M", "2XL", "XS", "XXL"].map((size) => ({ size, sku: `T-${size}` }));

    expect([...sizes].sort(compareVariants).map((v) => v.size)).toEqual(["XS", "S", "M", "L", "XL", "XXL", "2XL"]);
  });

  it("understands spelled-out sizes and keeps anything else after them, by SKU", () => {
    const variants = [
      { size: "Large", sku: "A-L" },
      { size: "Default", sku: "B" },
      { size: "Small", sku: "A-S" },
      { size: "Medium", sku: "A-M" },
    ];

    expect([...variants].sort(compareVariants).map((v) => v.size)).toEqual(["Small", "Medium", "Large", "Default"]);
  });
});
