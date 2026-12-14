import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { createStripeAppSale } from "@/lib/pos/sales";
import { listManagedProducts, setPosPrice, setPosStock, type AdjustmentLog, type PriceStore } from "@/lib/pos/manage";

const db = createTestDb();
const now = () => new Date("2026-12-14T18:00:00Z");
let prices: Map<string, number>;
const getPrices = async (slugs: string[]) => new Map(slugs.filter((s) => prices.has(s)).map((s) => [s, prices.get(s)!]));

let ids: Record<string, string>;

beforeEach(async () => {
  prices = new Map([["hoodie", 80]]);
  await resetDb(db);
  ids = {
    ...(await seedProduct(db, { slug: "hoodie", name: "Hoodie", stock: { "HOODIE-M": 3, "HOODIE-L": 0 } })).variantIds,
    ...(await seedProduct(db, { slug: "new-tee", name: "New tee", stock: { "TEE-M": 5 } })).variantIds,
    ...(await seedProduct(db, { slug: "retired", stock: { "R-M": 5 }, isActive: false })).variantIds,
  };
});

afterAll(async () => {
  await db.$disconnect();
});

const fakeLog = () => ({ record: vi.fn(async (_entry: Parameters<AdjustmentLog["record"]>[0]) => {}) }) satisfies AdjustmentLog;

async function stockOf(sku: string) {
  return (await db.productVariant.findUniqueOrThrow({ where: { sku } })).stock;
}

describe("the owner's product list", () => {
  it("lists live products, including ones without a price yet, with stock on hand and held", async () => {
    await createStripeAppSale({ db, getPrices, now }, { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] });

    const list = await listManagedProducts({ db, getPrices, now });

    expect(list.map((p) => [p.slug, p.priceCents])).toEqual([
      ["hoodie", 8000],
      ["new-tee", null],
    ]);
    expect(list[0].variants.map((v) => [v.sku, v.stock, v.held])).toEqual([
      ["HOODIE-M", 3, 1],
      ["HOODIE-L", 0, 0],
    ]);
  });
});

describe("the owner changing stock", () => {
  const input = (over: Partial<Parameters<typeof setPosStock>[1]> = {}) => ({
    sku: "HOODIE-M",
    previousStock: 3,
    newStock: 10,
    changedBy: "Peter",
    ...over,
  });

  it("sets the new stock and logs it like a Studio edit, so it can be undone there", async () => {
    const log = fakeLog();

    expect(await setPosStock({ db, log }, input())).toEqual({ sku: "HOODIE-M", stock: 10 });
    expect(await stockOf("HOODIE-M")).toBe(10);
    expect(log.record).toHaveBeenCalledWith({
      productName: "Hoodie",
      productSlug: "hoodie",
      sku: "HOODIE-M",
      variantLabel: "M",
      previousStock: 3,
      newStock: 10,
      changedBy: "Peter (POS)",
      status: "applied",
    });
  });

  it("refuses if stock changed since the list was loaded (e.g. a sale), and says what it is now", async () => {
    const log = fakeLog();

    await expect(setPosStock({ db, log }, input({ previousStock: 4 }))).rejects.toMatchObject({
      code: "stock_changed",
      details: { currentStock: 3 },
    });
    expect(await stockOf("HOODIE-M")).toBe(3);
    expect(log.record).toHaveBeenCalledWith(expect.objectContaining({ status: "rejected" }));
  });

  it.each([-1, 1.5, Number.NaN, 1_000_001])("refuses a stock of %s", async (newStock) => {
    await expect(setPosStock({ db, log: fakeLog() }, input({ newStock }))).rejects.toMatchObject({ code: "bad_request" });
    expect(await stockOf("HOODIE-M")).toBe(3);
  });

  it("refuses an unknown SKU", async () => {
    await expect(setPosStock({ db, log: fakeLog() }, input({ sku: "NOPE" }))).rejects.toMatchObject({ code: "unknown_item" });
  });

  it("keeps the new stock even if the log can't be written", async () => {
    const log = fakeLog();

    log.record.mockRejectedValueOnce(new Error("Sanity down"));

    await setPosStock({ db, log }, input());
    expect(await stockOf("HOODIE-M")).toBe(10);
  });
});

describe("the owner changing a price", () => {
  const fakeStore = () => ({ setPrice: vi.fn(async (_slug: string, _price: number) => true) }) satisfies PriceStore;

  it("writes the price to Sanity in dollars", async () => {
    const store = fakeStore();

    expect(await setPosPrice({ prices: store }, { slug: "new-tee", priceCents: 3500 })).toEqual({ slug: "new-tee", priceCents: 3500 });
    expect(store.setPrice).toHaveBeenCalledWith("new-tee", 35);
  });

  it.each([-100, 12.5, Number.NaN, 10_000_001])("refuses a price of %s cents", async (priceCents) => {
    const store = fakeStore();

    await expect(setPosPrice({ prices: store }, { slug: "new-tee", priceCents })).rejects.toMatchObject({ code: "bad_request" });
    expect(store.setPrice).not.toHaveBeenCalled();
  });

  it("says so when the product isn't in Sanity", async () => {
    const store = fakeStore();

    store.setPrice.mockResolvedValueOnce(false);

    await expect(setPosPrice({ prices: store }, { slug: "ghost", priceCents: 100 })).rejects.toMatchObject({ code: "unknown_item" });
  });
});
