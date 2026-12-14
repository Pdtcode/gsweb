import { describe, expect, it } from "vitest";

import { posThumbnail } from "@/lib/pos/catalog";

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
