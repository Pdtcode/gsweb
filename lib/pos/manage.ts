import type { PrismaClient } from "@/lib/generated/prisma";
import { compareVariants, posThumbnail } from "@/lib/pos/catalog";
import { toCents } from "@/lib/pos/pricing";
import { PosSaleError } from "@/lib/pos/sales";
import { heldQuantities } from "@/lib/pos/stock-holds";

/**
 * The owner's "Manage" screen in the POS: change stock and prices without the
 * Studio (owner only, see the routes under /api/pos/manage).
 *
 * Stock works like the Studio's stock panel: the change only applies if stock
 * is still what the owner was looking at (so a sale in between isn't erased),
 * and it's logged as an `inventoryAdjustment` in Sanity, which shows in Store
 * Setup → Inventory Log and the product's history, where it can be undone.
 * Prices are written to the Sanity product, where the store and POS read them.
 */
const MAX_STOCK = 1_000_000;
const MAX_PRICE_CENTS = 10_000_000;

export interface ManagedProduct {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  /** Null when the product has no price in Sanity yet (it can't be sold until it has one) */
  priceCents: number | null;
  variants: Array<{ variantId: string; sku: string; label: string; stock: number; held: number }>;
}

export async function listManagedProducts({
  db,
  getPrices,
  now = () => new Date(),
}: {
  db: PrismaClient;
  getPrices: (slugs: string[]) => Promise<Map<string, number>>;
  now?: () => Date;
}): Promise<ManagedProduct[]> {
  const products = await db.product.findMany({
    // Not removed in the POS Admin (an open ProductArchive entry, lib/pos/products.ts)
    where: { isActive: true, ProductVariant: { some: {} }, ProductArchive: { none: { restoredAt: null } } },
    include: { ProductVariant: true },
    orderBy: { name: "asc" },
  });
  const [prices, held] = await Promise.all([
    getPrices(products.map((p) => p.slug)),
    heldQuantities(
      db,
      products.flatMap((p) => p.ProductVariant.map((v) => v.id)),
      now(),
    ),
  ]);

  return products.map((p) => {
    const price = prices.get(p.slug);

    return {
      productId: p.id,
      slug: p.slug,
      name: p.name,
      image: posThumbnail(p.images[0] ?? null),
      priceCents: price === undefined ? null : toCents(price),
      variants: [...p.ProductVariant].sort(compareVariants).map((v) => ({
        variantId: v.id,
        sku: v.sku,
        label: variantLabel(v),
        stock: v.stock,
        held: held.get(v.id) ?? 0,
      })),
    };
  });
}

// Same as the Studio's stock panel: size-only variants are stored with colour "Size"
function variantLabel(variant: { size: string; color: string | null }) {
  return [variant.color && variant.color !== "Size" ? variant.color : null, variant.size].filter(Boolean).join(" ");
}

// ---------------------------------------------------------------------------
// Stock
// ---------------------------------------------------------------------------

export interface AdjustmentLog {
  /** Writes an inventoryAdjustment entry (Studio → Inventory Log). */
  record(entry: {
    productName: string;
    productSlug: string;
    sku: string;
    variantLabel: string;
    previousStock: number;
    newStock: number;
    changedBy: string;
    status: "applied" | "rejected";
    error?: string;
  }): Promise<void>;
}

export async function setPosStock(
  deps: { db: PrismaClient; log: AdjustmentLog },
  { sku, previousStock, newStock, changedBy }: { sku: string; previousStock: number; newStock: number; changedBy: string },
) {
  if (!Number.isInteger(newStock) || newStock < 0 || newStock > MAX_STOCK || !Number.isInteger(previousStock)) {
    throw new PosSaleError("bad_request", "Stock must be a whole number of 0 or more");
  }

  const variant = await deps.db.productVariant.findUnique({
    where: { sku: typeof sku === "string" ? sku : "" },
    include: { Product: { select: { name: true, slug: true } } },
  });

  if (!variant) throw new PosSaleError("unknown_item", "That item isn't in the database");

  const entry = {
    productName: variant.Product.name,
    productSlug: variant.Product.slug,
    sku: variant.sku,
    variantLabel: variantLabel(variant),
    previousStock,
    newStock,
    changedBy: `${changedBy} (POS)`,
  };

  // Only if stock is still what the owner saw: a sale in between isn't erased
  const { count } = await deps.db.productVariant.updateMany({
    where: { sku: variant.sku, stock: previousStock },
    data: { stock: newStock },
  });

  if (count === 0) {
    const current = await deps.db.productVariant.findUniqueOrThrow({ where: { sku: variant.sku }, select: { stock: true } });

    await logQuietly(deps.log, { ...entry, status: "rejected", error: `Stock changed to ${current.stock} before the save` });
    throw new PosSaleError("stock_changed", `Stock changed to ${current.stock} since you loaded it (probably a sale). Check and save again.`, {
      currentStock: current.stock,
    });
  }

  await logQuietly(deps.log, { ...entry, status: "applied" });

  return { sku: variant.sku, stock: newStock };
}

// The stock change already happened; a missing log entry isn't worth failing over
async function logQuietly(log: AdjustmentLog, entry: Parameters<AdjustmentLog["record"]>[0]) {
  try {
    await log.record(entry);
  } catch (error) {
    console.error(`[pos] Couldn't log the stock change for ${entry.sku}:`, error);
  }
}

// ---------------------------------------------------------------------------
// Price
// ---------------------------------------------------------------------------

export interface PriceStore {
  /** Sets the product's price in dollars; false if there's no such product. */
  setPrice(slug: string, price: number): Promise<boolean>;
}

export async function setPosPrice(deps: { prices: PriceStore }, { slug, priceCents }: { slug: string; priceCents: number }) {
  if (!Number.isInteger(priceCents) || priceCents < 0 || priceCents > MAX_PRICE_CENTS) {
    throw new PosSaleError("bad_request", "Enter a price of $0.00 or more");
  }
  if (typeof slug !== "string" || !slug) throw new PosSaleError("bad_request", "Which product?");

  if (!(await deps.prices.setPrice(slug, priceCents / 100))) {
    throw new PosSaleError("unknown_item", "That product isn't in the Studio");
  }

  return { slug, priceCents };
}
