import type { PrismaClient } from "@/lib/generated/prisma";
import { toCents } from "@/lib/pos/pricing";
import { heldQuantities } from "@/lib/pos/stock-holds";

export interface PosCatalogProduct {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  priceCents: number;
  variants: Array<{
    variantId: string;
    sku: string;
    size: string;
    color: string | null;
    /** The colorway's photo (first Sanity photo tagged with this color), if any */
    image: string | null;
    available: number;
  }>;
}

/** Sanity photos tagged with a color, in product order (main photo first), per product slug. */
export type ColorPhotos = Map<string, Array<{ color: string; url: string }>>;

/**
 * What the POS can sell: live products (Neon `isActive`) that have a price in
 * Sanity, each variant with its available stock (stock minus holds).
 */
export async function getPosCatalog({
  db,
  getPrices,
  getColorPhotos,
  now = () => new Date(),
}: {
  db: PrismaClient;
  getPrices: (slugs: string[]) => Promise<Map<string, number>>;
  getColorPhotos?: (slugs: string[]) => Promise<ColorPhotos>;
  now?: () => Date;
}): Promise<PosCatalogProduct[]> {
  const products = await db.product.findMany({
    // Not removed in the POS Admin (an open ProductArchive entry, lib/pos/products.ts)
    where: { isActive: true, ProductVariant: { some: {} }, ProductArchive: { none: { restoredAt: null } } },
    include: { ProductVariant: true },
    orderBy: { name: "asc" },
  });

  // Sanity prices and the holds at the same time; stock came with the products
  const slugs = products.map((p) => p.slug);
  const [prices, held, photos] = await Promise.all([
    getPrices(slugs),
    heldQuantities(
      db,
      products.flatMap((p) => p.ProductVariant.map((v) => v.id)),
      now(),
    ),
    // Nice to have: without them the picker shows the product photo
    getColorPhotos
      ? getColorPhotos(slugs).catch((error) => {
          console.error("[pos] Couldn't load colour photos:", error);

          return new Map() as ColorPhotos;
        })
      : new Map() as ColorPhotos,
  ]);

  return products
    .filter((p) => prices.has(p.slug))
    .map((p) => ({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      image: posThumbnail(p.images[0] ?? null),
      priceCents: toCents(prices.get(p.slug)!),
      variants: p.ProductVariant.map((v) => ({
        variantId: v.id,
        sku: v.sku,
        size: v.size,
        color: v.color,
        image: posThumbnail(colorPhoto(photos.get(p.slug), v.color)),
        available: Math.max(0, v.stock - (held.get(v.id) ?? 0)),
      })).sort(compareVariants),
    }));
}

/** Like the website cart (lib/product-image.ts): the first photo tagged with the color. */
function colorPhoto(photos: Array<{ color: string; url: string }> | undefined, color: string | null) {
  const wanted = color?.trim().toLowerCase();

  if (!wanted || !photos) return null;

  return photos.find((photo) => photo.color.trim().toLowerCase() === wanted)?.url ?? null;
}

/**
 * The till shows products as small tiles: ask Sanity's image CDN for a small
 * square (a few KB) instead of the full photo (often 2000 px, hundreds of KB).
 */
export function posThumbnail(url: string | null): string | null {
  if (!url) return null;

  try {
    const parsed = new URL(url);

    if (parsed.hostname !== "cdn.sanity.io" || parsed.search) return url;

    // Sanity names files "<id>-<width>x<height>.<ext>". A photo that isn't square is
    // fitted whole onto a white square with a margin, like the square product shots,
    // rather than cropped (which cut the sleeves off a landscape shirt photo).
    const size = parsed.pathname.match(/-(\d+)x(\d+)\.\w+$/);

    if (size && size[1] !== size[2]) return `${url}?w=320&h=320&fit=fill&bg=ffffff&pad=28&auto=format&q=70`;

    return `${url}?w=320&h=320&fit=crop&auto=format&q=70`;
  } catch {
    return url;
  }
}

const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "XXXL", "3XL", "4XL"];
const SIZE_WORDS: Record<string, string> = {
  "EXTRA SMALL": "XS",
  SMALL: "S",
  MEDIUM: "M",
  LARGE: "L",
  "EXTRA LARGE": "XL",
};

function sizeRank(size: string) {
  const key = size.trim().toUpperCase();
  const rank = SIZE_ORDER.indexOf(SIZE_WORDS[key] ?? key);

  return rank === -1 ? SIZE_ORDER.length : rank;
}

/** Clothing sizes in size order (S, M, L, XL), then everything else by SKU. */
export function compareVariants(a: { size: string; sku: string }, b: { size: string; sku: string }) {
  return sizeRank(a.size) - sizeRank(b.size) || a.sku.localeCompare(b.sku);
}
