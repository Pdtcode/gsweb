import type { PrismaClient } from "@/lib/generated/prisma";
import { toCents } from "@/lib/pos/pricing";
import { availableStock } from "@/lib/pos/stock-holds";

export interface PosCatalogProduct {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  priceCents: number;
  variants: Array<{ variantId: string; sku: string; size: string; color: string | null; available: number }>;
}

/**
 * What the POS can sell: live products (Neon `isActive`) that have a price in
 * Sanity, each variant with its available stock (stock minus holds).
 */
export async function getPosCatalog({
  db,
  getPrices,
  now = () => new Date(),
}: {
  db: PrismaClient;
  getPrices: (slugs: string[]) => Promise<Map<string, number>>;
  now?: () => Date;
}): Promise<PosCatalogProduct[]> {
  const products = await db.product.findMany({
    where: { isActive: true, ProductVariant: { some: {} } },
    include: { ProductVariant: true },
    orderBy: { name: "asc" },
  });

  const prices = await getPrices(products.map((p) => p.slug));
  const priced = products.filter((p) => prices.has(p.slug));
  const available = await availableStock(
    db,
    priced.flatMap((p) => p.ProductVariant.map((v) => v.id)),
    now(),
  );

  return priced.map((p) => ({
    productId: p.id,
    slug: p.slug,
    name: p.name,
    image: p.images[0] ?? null,
    priceCents: toCents(prices.get(p.slug)!),
    variants: p.ProductVariant.map((v) => ({
      variantId: v.id,
      sku: v.sku,
      size: v.size,
      color: v.color,
      available: available.get(v.id) ?? 0,
    })).sort((a, b) => a.sku.localeCompare(b.sku)),
  }));
}
