import { describe, expect, it } from "vitest";

import { priceSale } from "@/lib/pos/pricing";

describe("POS pricing", () => {
  it("adds the 5% service fee on the subtotal, like a web order", () => {
    expect(priceSale([{ unitPriceCents: 4000, quantity: 2 }])).toEqual({
      subtotalCents: 8000,
      discountCents: 0,
      serviceFeeCents: 400,
      totalCents: 8400,
      clientShareCents: 8000,
    });
  });

  it("charges no service fee on a cash sale: the customer pays the items, all of it the client's", () => {
    expect(priceSale([{ unitPriceCents: 4000, quantity: 2 }], 500, { serviceFee: false })).toEqual({
      subtotalCents: 8000,
      discountCents: 500,
      serviceFeeCents: 0,
      totalCents: 7500,
      clientShareCents: 7500,
    });
  });

  it("rounds the fee to the nearest cent", () => {
    // 5% of $12.99 = 64.95 cents -> 65
    const price = priceSale([{ unitPriceCents: 1299, quantity: 1 }]);

    expect(price.serviceFeeCents).toBe(65);
    expect(price.totalCents).toBe(1364);
  });

  it("gives the client everything except the platform's fee", () => {
    const price = priceSale([
      { unitPriceCents: 2500, quantity: 1 },
      { unitPriceCents: 999, quantity: 3 },
    ]);

    expect(price.clientShareCents).toBe(price.totalCents - price.serviceFeeCents);
    expect(price.subtotalCents).toBe(2500 + 2997);
  });

  it("refuses an empty sale or a bad quantity", () => {
    expect(() => priceSale([])).toThrow();
    expect(() => priceSale([{ unitPriceCents: 1000, quantity: 0 }])).toThrow();
    expect(() => priceSale([{ unitPriceCents: 1000, quantity: 1.5 }])).toThrow();
  });
});
