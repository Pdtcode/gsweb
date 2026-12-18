import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { getPosCatalog } from "@/lib/pos/catalog";
import { listManagedProducts } from "@/lib/pos/manage";
import {
  createPosProduct,
  listArchivedProducts,
  removePosProduct,
  restorePosProduct,
  type ProductCatalogStore,
} from "@/lib/pos/products";
import { completeQrSale } from "@/lib/pos/qr";
import { createStripeAppSale } from "@/lib/pos/sales";

const db = createTestDb();
let clock = new Date("2026-12-18T18:00:00Z");
const now = () => clock;
let prices: Map<string, number>;
const getPrices = async (slugs: string[]) => new Map(slugs.filter((s) => prices.has(s)).map((s) => [s, prices.get(s)!]));

/** Sanity, faked: remembers created products and the isActive switch. */
function fakeStore() {
  const created: Array<Parameters<ProductCatalogStore["create"]>[0]> = [];
  const active = new Map<string, boolean>();

  return {
    created,
    active,
    slugTaken: vi.fn(async (slug: string) => created.some((doc) => doc.slug.current === slug)),
    create: vi.fn(async (doc: Parameters<ProductCatalogStore["create"]>[0]) => {
      created.push(doc);
      prices.set(doc.slug.current, doc.price);
    }),
    setActive: vi.fn(async (slug: string, isActive: boolean) => {
      active.set(slug, isActive);

      return true;
    }),
  } satisfies ProductCatalogStore & Record<string, unknown>;
}

let ids: Record<string, string>;
let hoodieId: string;
let lines: string[];

beforeEach(async () => {
  clock = new Date("2026-12-18T18:00:00Z");
  prices = new Map([["hoodie", 80], ["sticker", 5]]);
  await resetDb(db);
  const hoodie = await seedProduct(db, { slug: "hoodie", name: "Hoodie", stock: { "HOODIE-M": 3, "HOODIE-L": 1 } });
  const sticker = await seedProduct(db, { slug: "sticker", name: "Sticker", stock: { "STICKER-Default": 10 } });

  hoodieId = hoodie.product.id;
  ids = { ...hoodie.variantIds, ...sticker.variantIds };
  lines = [];
  const record = (line: unknown) => {
    if (typeof line === "string" && line.startsWith("[pos] product")) lines.push(line);
  };

  vi.spyOn(console, "info").mockImplementation(record);
  vi.spyOn(console, "error").mockImplementation(record);
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(async () => {
  await db.$disconnect();
});

const catalogSlugs = async () => (await getPosCatalog({ db, getPrices, now })).map((p) => p.slug);
const tee = {
  name: "Tour Tee",
  priceCents: 3500,
  variants: [
    { color: "Black", size: "Medium", stock: 4 },
    { color: "Black", size: "Large", stock: 0 },
  ],
};

describe("adding a new product in the POS", () => {
  it("creates it in Sanity (hidden from the website) and in the database with its starting stock", async () => {
    const store = fakeStore();
    const product = await createPosProduct({ db, store, now }, tee, { by: "Peter" });

    expect(store.created[0]).toMatchObject({ _id: product.productId, name: "Tour Tee", price: 35, dropExclusive: true });
    expect(await db.product.findUniqueOrThrow({ where: { id: product.productId }, include: { ProductVariant: true } })).toMatchObject({
      slug: "tour-tee",
      isActive: true,
      ProductVariant: expect.arrayContaining([
        expect.objectContaining({ sku: "TOUR-BLACK-M", color: "Black", size: "Medium", stock: 4 }),
        expect.objectContaining({ sku: "TOUR-BLACK-L", stock: 0 }),
      ]),
    });
    expect(await catalogSlugs()).toContain("tour-tee");
    expect(lines).toEqual([`[pos] product.created product=tour-tee variants=2 stock=4 price=35 by=Peter`]);
  });

  it("can be sold straight away, and the stock goes down", async () => {
    const product = await createPosProduct({ db, store: fakeStore(), now }, tee, { by: "Peter" });
    const variant = await db.productVariant.findUniqueOrThrow({ where: { sku: "TOUR-BLACK-M" } });
    const sale = await createStripeAppSale({ db, getPrices, now }, { lines: [{ variantId: variant.id, quantity: 1 }] });

    await db.order.update({ where: { id: sale.orderId }, data: { paymentMethod: "qr" } });
    await completeQrSale({ db }, { orderId: sale.orderId, paymentIntentId: "pi_1" });

    expect(sale.totalCents).toBeGreaterThan(3500);
    expect((await db.productVariant.findUniqueOrThrow({ where: { id: variant.id } })).stock).toBe(3);
    expect(product.slug).toBe("tour-tee");
  });

  it("picks a free web address and free SKUs when the name or SKUs are already used", async () => {
    const store = fakeStore();

    await seedProduct(db, { slug: "tour-tee", stock: { "TOUR-BLACK-M": 1 } });

    const product = await createPosProduct({ db, store, now }, tee, { by: "Peter" });

    expect(product.slug).toBe("tour-tee-2");
    expect(product.variants.map((v) => v.sku)).toEqual(["TOUR2-BLACK-M", "TOUR2-BLACK-L"]);

    // Taken in Sanity only (e.g. a draft never published) counts too
    store.slugTaken.mockImplementation(async (slug: string) => ["tour-tee", "tour-tee-2", "tour-tee-3"].includes(slug));
    const again = await createPosProduct({ db, store, now }, tee, { by: "Peter" });

    expect(again.slug).toBe("tour-tee-4");
  });

  it("saves nothing when Sanity refuses, so there's no half-made product", async () => {
    const store = fakeStore();

    store.create.mockRejectedValueOnce(new Error("Sanity down"));

    await expect(createPosProduct({ db, store, now }, tee, { by: "Peter" })).rejects.toMatchObject({ code: "product_failed" });
    expect(await db.product.count({ where: { slug: "tour-tee" } })).toBe(0);
    expect(await db.productVariant.count({ where: { sku: { startsWith: "TOUR" } } })).toBe(0);
    expect(lines).toEqual([`[pos] product.create-failed product=tour-tee by=Peter error="Sanity down"`]);
  });
});

describe("removing a product from the POS", () => {
  it("hides it from the POS only, keeping the product, its stock and its past sales", async () => {
    const store = fakeStore();
    const sale = await createStripeAppSale({ db, getPrices, now }, { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] });

    await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "Peter" });

    expect(await catalogSlugs()).toEqual(["sticker"]);
    expect((await listManagedProducts({ db, getPrices, now })).map((p) => p.slug)).toEqual(["sticker"]);
    // Not deleted: the row, the stock and the sale are all still there
    expect(await db.product.findUniqueOrThrow({ where: { id: hoodieId } })).toMatchObject({ isActive: true });
    expect((await db.productVariant.findUniqueOrThrow({ where: { id: ids["HOODIE-M"] } })).stock).toBe(3);
    expect(await db.orderItem.count({ where: { orderId: sale.orderId } })).toBe(1);
    // Still on the website
    expect(store.setActive).not.toHaveBeenCalled();
    expect(lines).toEqual([`[pos] product.removed product=hoodie scope=pos by=Peter`]);
  });

  it("can't be sold from a cart filled before it was removed, but the web store still sells it", async () => {
    await removePosProduct({ db, store: fakeStore(), now }, { productId: hoodieId }, { by: "Peter" });

    await expect(
      createStripeAppSale({ db, getPrices, now }, { lines: [{ variantId: ids["HOODIE-M"], quantity: 1 }] }),
    ).rejects.toMatchObject({ code: "unknown_item" });
    expect((await db.productVariant.findUniqueOrThrow({ where: { id: ids["HOODIE-M"] } })).stock).toBe(3);
  });

  it("keeps a snapshot of the product in the archive", async () => {
    await removePosProduct({ db, store: fakeStore(), now, getPrices }, { productId: hoodieId }, { by: "Peter" });

    expect(await db.productArchive.findFirstOrThrow({ where: { productId: hoodieId } })).toMatchObject({
      scope: "pos",
      archivedBy: "Peter",
      archivedAt: clock,
      restoredAt: null,
      snapshot: {
        name: "Hoodie",
        slug: "hoodie",
        priceCents: 8000,
        variants: [
          { sku: "HOODIE-M", label: "M", stock: 3 },
          { sku: "HOODIE-L", label: "L", stock: 1 },
        ],
      },
    });
  });

  it("can also take it off the online store", async () => {
    const store = fakeStore();

    await removePosProduct({ db, store, now }, { productId: hoodieId, scope: "everywhere" }, { by: "Peter" });

    expect(store.active.get("hoodie")).toBe(false);
    expect((await db.product.findUniqueOrThrow({ where: { id: hoodieId } })).isActive).toBe(false);
    expect(await catalogSlugs()).toEqual(["sticker"]);
    expect(lines).toEqual([`[pos] product.removed product=hoodie scope=everywhere by=Peter`]);
  });

  it("keeps it on the POS when the store can't be switched off", async () => {
    const store = fakeStore();

    store.setActive.mockRejectedValueOnce(new Error("Sanity down"));

    await expect(
      removePosProduct({ db, store, now }, { productId: hoodieId, scope: "everywhere" }, { by: "Peter" }),
    ).rejects.toMatchObject({ code: "product_failed" });
    expect(await catalogSlugs()).toContain("hoodie");
    expect(await db.productArchive.count()).toBe(0);
  });

  it("removing twice keeps one archive entry, and can widen POS-only to everywhere", async () => {
    const store = fakeStore();

    await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "Peter" });
    await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "Peter" });
    await removePosProduct({ db, store, now }, { productId: hoodieId, scope: "everywhere" }, { by: "Peter" });

    expect(await db.productArchive.findMany({ where: { productId: hoodieId } })).toEqual([
      expect.objectContaining({ scope: "everywhere", restoredAt: null }),
    ]);
    expect(store.active.get("hoodie")).toBe(false);
  });

  it("two owners removing at once leave a single open entry", async () => {
    const store = fakeStore();

    await Promise.allSettled([
      removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "A" }),
      removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "B" }),
    ]);

    expect(await db.productArchive.count({ where: { productId: hoodieId, restoredAt: null } })).toBe(1);
  });

  it("refuses an unknown product or scope", async () => {
    await expect(removePosProduct({ db, store: fakeStore(), now }, { productId: "nope" }, { by: "P" })).rejects.toMatchObject({
      code: "product_not_found",
    });
    await expect(
      removePosProduct({ db, store: fakeStore(), now }, { productId: hoodieId, scope: "nowhere" as "pos" }, { by: "P" }),
    ).rejects.toMatchObject({ code: "bad_request" });
  });
});

describe("restoring a removed product", () => {
  it("lists what's archived, newest first, with who removed it and from where", async () => {
    const store = fakeStore();

    await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "Peter" });
    clock = new Date("2026-12-18T19:00:00Z");
    const sticker = await db.product.findUniqueOrThrow({ where: { slug: "sticker" } });

    await removePosProduct({ db, store, now }, { productId: sticker.id, scope: "everywhere" }, { by: "Sam" });

    expect(await listArchivedProducts(db)).toEqual([
      expect.objectContaining({ slug: "sticker", name: "Sticker", scope: "everywhere", archivedBy: "Sam", stock: 10 }),
      expect.objectContaining({ slug: "hoodie", name: "Hoodie", scope: "pos", archivedBy: "Peter", stock: 4 }),
    ]);
  });

  it("puts a POS-only removal back on the POS, and keeps the history", async () => {
    const store = fakeStore();
    const { archiveId } = await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "Peter" });

    lines.length = 0;
    await restorePosProduct({ db, store, now }, { archiveId }, { by: "Sam" });

    expect(await catalogSlugs()).toContain("hoodie");
    expect(await listArchivedProducts(db)).toEqual([]);
    expect(await db.productArchive.findUniqueOrThrow({ where: { id: archiveId } })).toMatchObject({
      restoredBy: "Sam",
      restoredAt: clock,
    });
    expect(store.setActive).not.toHaveBeenCalled();
    expect(lines).toEqual([`[pos] product.restored product=hoodie scope=pos by=Sam`]);
  });

  it("puts an everywhere removal back on the website too", async () => {
    const store = fakeStore();
    const { archiveId } = await removePosProduct({ db, store, now }, { productId: hoodieId, scope: "everywhere" }, { by: "P" });

    await restorePosProduct({ db, store, now }, { archiveId }, { by: "P" });

    expect(store.active.get("hoodie")).toBe(true);
    expect((await db.product.findUniqueOrThrow({ where: { id: hoodieId } })).isActive).toBe(true);
    expect(await catalogSlugs()).toContain("hoodie");
  });

  it("stays archived when the website can't be switched back on", async () => {
    const store = fakeStore();
    const { archiveId } = await removePosProduct({ db, store, now }, { productId: hoodieId, scope: "everywhere" }, { by: "P" });

    store.setActive.mockRejectedValueOnce(new Error("Sanity down"));

    await expect(restorePosProduct({ db, store, now }, { archiveId }, { by: "P" })).rejects.toMatchObject({
      code: "product_failed",
    });
    expect(await listArchivedProducts(db)).toHaveLength(1);
  });

  it("restoring twice is harmless; an unknown entry is refused", async () => {
    const store = fakeStore();
    const { archiveId } = await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "P" });

    await restorePosProduct({ db, store, now }, { archiveId }, { by: "P" });
    await restorePosProduct({ db, store, now }, { archiveId }, { by: "P" });
    expect(await db.productArchive.count({ where: { restoredAt: null } })).toBe(0);

    await expect(
      restorePosProduct({ db, store, now }, { archiveId: "00000000-0000-0000-0000-000000000000" }, { by: "P" }),
    ).rejects.toMatchObject({ code: "product_not_found" });
  });

  it("can be removed again after a restore", async () => {
    const store = fakeStore();
    const first = await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "P" });

    await restorePosProduct({ db, store, now }, { archiveId: first.archiveId }, { by: "P" });
    const second = await removePosProduct({ db, store, now }, { productId: hoodieId }, { by: "P" });

    expect(second.archiveId).not.toBe(first.archiveId);
    expect(await catalogSlugs()).toEqual(["sticker"]);
  });
});
