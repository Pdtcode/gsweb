import { describe, expect, it } from "vitest";

import { chooseDiscount, discountAmount, isUsable, parseDiscountInput, type PosDiscount } from "@/lib/pos/discounts";
import { priceSale } from "@/lib/pos/pricing";

const now = new Date("2026-12-14T18:00:00Z");

const discount = (over: Partial<PosDiscount> = {}): PosDiscount => ({
  id: "d1",
  name: "Friends 10%",
  type: "percentage",
  value: 10,
  applies: "pick",
  isActive: true,
  startsAt: null,
  endsAt: null,
  minSpendCents: null,
  productSlugs: [],
  ...over,
});

// A $80 hoodie and two $5 stickers: $90
const lines = [
  { slug: "hoodie", unitPriceCents: 8000, quantity: 1 },
  { slug: "sticker", unitPriceCents: 500, quantity: 2 },
];

describe("how much a POS discount takes off", () => {
  it("takes a percentage of the items", () => {
    expect(discountAmount(discount(), lines, now)).toBe(900);
  });

  it("takes a fixed amount, never more than the items cost", () => {
    expect(discountAmount(discount({ type: "fixed", value: 5 }), lines, now)).toBe(500);
    expect(discountAmount(discount({ type: "fixed", value: 500 }), lines, now)).toBe(9000);
  });

  it("only counts the chosen products, when it has any", () => {
    expect(discountAmount(discount({ productSlugs: ["sticker"] }), lines, now)).toBe(100);
    expect(discountAmount(discount({ type: "fixed", value: 20, productSlugs: ["sticker"] }), lines, now)).toBe(1000);
    expect(discountAmount(discount({ productSlugs: ["cap"] }), lines, now)).toBe(0);
  });

  it("needs the minimum spend, on the whole sale", () => {
    expect(discountAmount(discount({ minSpendCents: 9000 }), lines, now)).toBe(900);
    expect(discountAmount(discount({ minSpendCents: 9001 }), lines, now)).toBe(0);
  });

  it("only works while switched on and inside its dates, e.g. during an event", () => {
    expect(isUsable(discount({ isActive: false }), now)).toBe(false);
    expect(isUsable(discount({ startsAt: "2026-12-15T00:00:00Z" }), now)).toBe(false);
    expect(isUsable(discount({ endsAt: "2026-12-14T17:00:00Z" }), now)).toBe(false);
    expect(isUsable(discount({ startsAt: "2026-12-14T10:00:00Z", endsAt: "2026-12-14T22:00:00Z" }), now)).toBe(true);
    expect(discountAmount(discount({ isActive: false }), lines, now)).toBe(0);
  });
});

describe("which discount a sale gets", () => {
  const auto5 = discount({ id: "auto5", name: "Pop-up $5 off", type: "fixed", value: 5, applies: "auto" });
  const auto20 = discount({ id: "auto20", name: "Pop-up 20%", value: 20, applies: "auto", minSpendCents: 20000 });
  const friends = discount({ id: "friends", name: "Friends 10%", value: 10, applies: "pick" });

  it("applies the best automatic discount by itself", () => {
    expect(chooseDiscount([auto5, auto20, friends], lines, now)).toEqual({ id: "auto5", name: "Pop-up $5 off", amountCents: 500 });
  });

  it("applies a discount staff picked, when it's worth more than the automatic one", () => {
    expect(chooseDiscount([auto5, friends], lines, now, "friends")).toEqual({ id: "friends", name: "Friends 10%", amountCents: 900 });
  });

  it("keeps the automatic one when it's worth more than the picked one: one discount per sale", () => {
    const big = discount({ id: "big", name: "Big auto", value: 50, applies: "auto" });

    expect(chooseDiscount([big, friends], lines, now, "friends")).toMatchObject({ id: "big" });
  });

  it("gives no discount when none applies", () => {
    expect(chooseDiscount([friends], lines, now)).toBeNull();
    expect(chooseDiscount([], lines, now)).toBeNull();
  });

  it("refuses a picked discount that doesn't apply to this sale, or doesn't exist", () => {
    expect(() => chooseDiscount([discount({ id: "x", productSlugs: ["cap"] })], lines, now, "x")).toThrow(/doesn't apply/);
    expect(() => chooseDiscount([discount({ id: "x", isActive: false })], lines, now, "x")).toThrow(/doesn't apply/);
    expect(() => chooseDiscount([], lines, now, "ghost")).toThrow(/doesn't apply/);
  });
});

describe("a discounted sale's price", () => {
  it("takes the discount off the items; the 5% fee is on the price before the discount, like web checkout", () => {
    expect(priceSale(lines, 900)).toEqual({
      subtotalCents: 9000,
      discountCents: 900,
      serviceFeeCents: 450,
      totalCents: 8550,
      clientShareCents: 8100,
    });
  });

  it("never discounts more than the items", () => {
    expect(() => priceSale(lines, 9001)).toThrow();
    expect(() => priceSale(lines, -1)).toThrow();
  });

  it("is unchanged without a discount", () => {
    expect(priceSale(lines)).toMatchObject({ discountCents: 0, totalCents: 9450, clientShareCents: 9000 });
  });
});

describe("checking a discount the owner saves", () => {
  const valid = {
    name: " Friends 10% ",
    type: "percentage",
    value: 10,
    applies: "pick",
    isActive: true,
    startsAt: null,
    endsAt: null,
    minSpendCents: null,
    productSlugs: [],
  };

  it("accepts a valid discount, tidying the name", () => {
    expect(parseDiscountInput(valid)).toEqual({ ...valid, name: "Friends 10%" });
  });

  it.each([
    [{ name: "" }, /name/],
    [{ type: "bogus" }, /percentage or a fixed amount/],
    [{ value: 0 }, /more than 0/],
    [{ value: 101 }, /100%/],
    [{ applies: "sometimes" }, /automatically or is picked/],
    [{ startsAt: "2026-12-15T00:00:00Z", endsAt: "2026-12-14T00:00:00Z" }, /end after it starts/],
    [{ startsAt: "not a date" }, /date/],
    [{ minSpendCents: -5 }, /minimum spend/],
    [{ productSlugs: "hoodie" }, /products/],
  ])("refuses %j", (change, message) => {
    expect(() => parseDiscountInput({ ...valid, ...change })).toThrow(message);
  });

  it("allows a fixed amount over 100", () => {
    expect(parseDiscountInput({ ...valid, type: "fixed", value: 150 })).toMatchObject({ value: 150 });
  });
});
