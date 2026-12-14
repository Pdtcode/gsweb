import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import type { PosDiscount } from "@/lib/pos/discounts";
import { createQrSale, type CheckoutGateway } from "@/lib/pos/qr";
import { createReaderSale, type ReaderGateway } from "@/lib/pos/reader";
import { createStripeAppSale, getSale } from "@/lib/pos/sales";

const db = createTestDb();
const now = () => new Date("2026-12-14T18:00:00Z");
const getPrices = async () =>
  new Map([
    ["hoodie", 80],
    ["sticker", 5],
  ]);

const discount = (over: Partial<PosDiscount>): PosDiscount => ({
  id: "d",
  name: "Discount",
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

const friends = discount({ id: "friends", name: "Friends 10%" });
const popUp = discount({ id: "popup", name: "Pop-up $5 off", type: "fixed", value: 5, applies: "auto" });

let ids: Record<string, string>;

beforeEach(async () => {
  await resetDb(db);
  ids = {
    ...(await seedProduct(db, { slug: "hoodie", stock: { "HOODIE-M": 5 } })).variantIds,
    ...(await seedProduct(db, { slug: "sticker", stock: { "STICKER-Default": 10 } })).variantIds,
  };
});

afterAll(async () => {
  await db.$disconnect();
});

// $80 hoodie + $5 sticker = $85 of items
const lines = () => [
  { variantId: ids["HOODIE-M"], quantity: 1 },
  { variantId: ids["STICKER-Default"], quantity: 1 },
];

const deps = (discounts: PosDiscount[]) => ({ db, getPrices, now, getDiscounts: async () => discounts });

describe("a discounted POS sale", () => {
  it("applies an automatic discount by itself and saves it on the order", async () => {
    const sale = await createStripeAppSale(deps([popUp, friends]), { lines: lines() });

    // $85 − $5 + 5% of $85 ($4.25)
    expect(sale).toMatchObject({ subtotalCents: 8500, discountCents: 500, discountName: "Pop-up $5 off", serviceFeeCents: 425, totalCents: 8425 });
    expect(await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).toMatchObject({ campaignName: "Pop-up $5 off" });
    expect(Number((await db.order.findUniqueOrThrow({ where: { id: sale.orderId } })).campaignDiscount)).toBe(5);
    expect(await getSale(db, sale.orderId)).toMatchObject({ discountCents: 500, discountName: "Pop-up $5 off", totalCents: 8425 });
  });

  it("applies the discount staff picked when it's better", async () => {
    const sale = await createStripeAppSale(deps([popUp, friends]), { lines: lines(), discountId: "friends" });

    expect(sale).toMatchObject({ discountCents: 850, discountName: "Friends 10%", totalCents: 8500 - 850 + 425 });
  });

  it("refuses a picked discount that doesn't apply, holding no stock", async () => {
    const capsOnly = discount({ id: "caps", productSlugs: ["cap"] });

    await expect(createStripeAppSale(deps([capsOnly]), { lines: lines(), discountId: "caps" })).rejects.toMatchObject({
      code: "discount_not_applicable",
    });
    expect(await db.stockHold.count()).toBe(0);
  });

  it("works without any discounts set up", async () => {
    const sale = await createStripeAppSale({ db, getPrices, now }, { lines: lines() });

    expect(sale).toMatchObject({ discountCents: 0, discountName: null, totalCents: 8925 });
  });

  it("puts the discount on the QR payment page, so the page total matches", async () => {
    const create = vi.fn(async (_args: Parameters<CheckoutGateway["create"]>[0]) => ({ id: "cs_1", url: null, clientSecret: "cs_1_secret" }));
    const checkout = { create, get: vi.fn(), expire: vi.fn() } as unknown as CheckoutGateway;

    const sale = await createQrSale({ ...deps([popUp]), checkout, siteUrl: "https://shop.test" }, { lines: lines() });
    const args = create.mock.calls[0][0];
    const itemsTotal = args.lines.reduce((sum, line) => sum + line.unitAmountCents * line.quantity, 0);

    expect(args.discount).toEqual({ name: "Pop-up $5 off", amountCents: 500 });
    expect(itemsTotal + args.serviceFeeCents - args.discount!.amountCents).toBe(sale.totalCents);
    // The platform's fee is unchanged by the discount
    expect(args.applicationFeeCents).toBe(425);
  });

  it("charges the discounted total on the reader and shows the discount there", async () => {
    const reader = {
      createPayment: vi.fn(async () => ({ id: "pi_1" })),
      collect: vi.fn(async (_args: Parameters<ReaderGateway["collect"]>[0]) => {}),
      get: vi.fn(),
      cancel: vi.fn(),
    } as unknown as ReaderGateway & { createPayment: ReturnType<typeof vi.fn>; collect: ReturnType<typeof vi.fn> };

    const sale = await createReaderSale({ ...deps([popUp]), reader }, { lines: lines(), readerId: "tmr_1" });

    expect(reader.createPayment).toHaveBeenCalledWith(expect.objectContaining({ amountCents: 8425, applicationFeeCents: 425 }));
    expect(reader.collect).toHaveBeenCalledWith(
      expect.objectContaining({ totalCents: 8425, discount: { name: "Pop-up $5 off", amountCents: 500 } }),
    );
    expect(sale.totalCents).toBe(8425);
  });
});
