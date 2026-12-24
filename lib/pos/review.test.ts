import { describe, expect, it } from "vitest";

import { REVIEW_DESCRIPTION_MAX, REVIEW_RULE, reviewScreen } from "@/lib/pos/review";

const sale = {
  items: [
    { name: "Crash Dummy Hoodie · Blue / M", unitAmountCents: 16000, quantity: 1 },
    { name: "Sticker", unitAmountCents: 500, quantity: 2 },
  ],
  discount: null,
  serviceFeeCents: 425,
  totalCents: 17425,
};

describe("the review screen on the reader", () => {
  it("reads like a receipt: items (a quantity only when more than one), a line, subtotal and fee, a thin line above the total", () => {
    const screen = reviewScreen(sale);

    expect(screen.title).toBe("Review your order");
    expect(screen.payLabel).toBe("Pay $174.25");
    expect(screen.description).toBe(
      [
        "Crash Dummy Hoodie · Blue / M  $160.00",
        "Sticker × 2  $10.00",
        REVIEW_RULE,
        "Subtotal  $170.00",
        "Service fee  $4.25",
        REVIEW_RULE,
        "Total  $174.25",
      ].join("\n"),
    );
  });

  it("shows a discount as money off", () => {
    const screen = reviewScreen({ ...sale, discount: { name: "Pop-up 10%", amountCents: 1700 }, totalCents: 15725 });

    expect(screen.description).toContain("Subtotal  $170.00\nPop-up 10%  −$17.00\nService fee  $4.25");
    expect(screen.description).toContain("Total  $157.25");
  });

  it("leaves out a zero service fee", () => {
    expect(reviewScreen({ ...sale, serviceFeeCents: 0 }).description).not.toContain("Service fee");
  });

  it("fits a big order in Stripe's 500 characters, keeping the total and saying how many more items", () => {
    const items = Array.from({ length: 40 }, (_, i) => ({
      name: `Limited edition long product name number ${i + 1}`,
      unitAmountCents: 1000,
      quantity: 1,
    }));
    const screen = reviewScreen({ items, discount: null, serviceFeeCents: 425, totalCents: 40425 });

    expect(screen.description.length).toBeLessThanOrEqual(REVIEW_DESCRIPTION_MAX);
    expect(screen.description).toMatch(/\+ \d+ more items/);
    expect(screen.description.endsWith("Total  $404.25")).toBe(true);
  });

  it("shortens a name too long for one line", () => {
    const screen = reviewScreen({ ...sale, items: [{ name: "x".repeat(300), unitAmountCents: 100, quantity: 1 }] });

    expect(screen.description.split("\n")[0].length).toBeLessThanOrEqual(80);
    expect(screen.description).toContain("…");
  });
});
