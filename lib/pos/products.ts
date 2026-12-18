import crypto from "crypto";

import { Prisma, type PrismaClient } from "@/lib/generated/prisma";
import { compareVariants } from "@/lib/pos/catalog";
import { posLog, posLogError } from "@/lib/pos/log";
import { toCents } from "@/lib/pos/pricing";
import { PosSaleError } from "@/lib/pos/sales";

/**
 * The owner adding and removing products in the POS Admin (owner-only routes
 * under /api/pos/manage/products).
 *
 * Add: a new product is created in Sanity, hidden from the website
 * (`dropExclusive`, like the "POS test item"), and in Neon with its starting
 * stock, so it can be sold straight away. Show it online later in the Studio.
 *
 * Remove: nothing is deleted. Past orders and stock rows point at the Product
 * row, so it stays; an open `ProductArchive` entry (with a snapshot) hides it
 * from the POS. Scope "everywhere" also switches it off in the store (Sanity
 * `isActive`). Restore closes the entry and undoes that.
 */
export type RemoveScope = "pos" | "everywhere";

export interface NewProductInput {
  name: string;
  priceCents: number;
  /** One row per variant. Leave colour and/or size out for products without them. */
  variants: Array<{ color?: string; size?: string; stock: number }>;
}

interface SanityInventoryItem {
  _key: string;
  option: string;
  sku: string;
  quantity: number;
}

export interface NewSanityProduct {
  _id: string;
  _type: "product";
  name: string;
  slug: { _type: "slug"; current: string };
  price: number;
  isActive: true;
  inStock: true;
  dropExclusive: true;
  publishedAt: string;
  variants?: Array<{ _key: string; variantId: string; name: "Color" | "Size"; options: string[]; inventory?: SanityInventoryItem[] }>;
  totalInventory?: number;
  sku?: string;
}

/** Sanity, for products: the real one is lib/pos/products-sanity.ts. */
export interface ProductCatalogStore {
  slugTaken(slug: string): Promise<boolean>;
  create(doc: NewSanityProduct): Promise<void>;
  /** Switches the product on or off in the store. False if it isn't in Sanity. */
  setActive(slug: string, isActive: boolean): Promise<boolean>;
}

const MAX_NAME = 80;
const MAX_VARIANTS = 60;
const MAX_STOCK = 1_000_000;
const MAX_PRICE_CENTS = 10_000_000;
// One word: the product sync reads the first word of "Black Medium" as the colour
const COLOR = /^[\p{L}\p{N}][\p{L}\p{N}-]{0,19}$/u;
const SIZE = /^[\p{L}\p{N}][\p{L}\p{N} ./-]{0,19}$/u;
const SIZE_CODES: Record<string, string> = {
  "extra small": "XS",
  small: "S",
  medium: "M",
  large: "L",
  "extra large": "XL",
  "one size": "OS",
};

export function slugify(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
}

const bad = (message: string) => new PosSaleError("bad_request", message);
const code = (text: string) => text.normalize("NFKD").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
const sizeCode = (size: string) => SIZE_CODES[size.toLowerCase()] ?? code(size);
const key = () => crypto.randomBytes(6).toString("hex");

/**
 * Checks the owner's form and turns it into the Sanity document and the Neon
 * variants, stored the same way the Studio + product sync would store them.
 */
export function planNewProduct(input: NewProductInput, { skuSuffix }: { skuSuffix?: number } = {}) {
  const name = typeof input?.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";

  if (name.length < 2 || name.length > MAX_NAME) throw bad("Give the product a name (2–80 characters)");
  if (!slugify(name)) throw bad("The name needs at least one letter or number");
  if (!Number.isInteger(input.priceCents) || input.priceCents <= 0 || input.priceCents > MAX_PRICE_CENTS) {
    throw bad("Enter a price above $0");
  }

  const rows = Array.isArray(input.variants) ? input.variants : [];

  if (rows.length === 0 || rows.length > MAX_VARIANTS) throw bad("Add between 1 and 60 variants");

  const variants = rows.map((row) => ({
    color: typeof row?.color === "string" && row.color.trim() ? row.color.trim() : undefined,
    size: typeof row?.size === "string" && row.size.trim() ? row.size.trim().replace(/\s+/g, " ") : undefined,
    stock: row?.stock,
  }));
  const hasColor = variants.some((v) => v.color);
  const hasSize = variants.some((v) => v.size);

  for (const v of variants) {
    if (!Number.isInteger(v.stock) || (v.stock as number) < 0 || (v.stock as number) > MAX_STOCK) {
      throw bad("Stock must be a whole number, 0 or more");
    }
    if (hasColor !== Boolean(v.color)) throw bad("Give every variant a colour, or none of them");
    if (hasSize !== Boolean(v.size)) throw bad("Give every variant a size, or none of them");
    if (v.color && !COLOR.test(v.color)) {
      throw bad(`"${v.color}": colours must be one word (use a hyphen, e.g. Light-Blue)`);
    }
    if (v.size && !SIZE.test(v.size)) throw bad(`"${v.size}" isn't a size the store can use`);
  }

  if (!hasColor && !hasSize && variants.length > 1) throw bad("A product without colours or sizes has one stock count");

  const seen = new Set<string>();

  for (const v of variants) {
    const id = `${v.color ? code(v.color) : ""}|${v.size ? sizeCode(v.size) : ""}`;

    if (seen.has(id)) throw bad(`${[v.color, v.size].filter(Boolean).join(" ")} is listed twice`);
    seen.add(id);
  }

  const slug = slugify(name);
  const prefix = `${code(slug).slice(0, 4) || "ITEM"}${skuSuffix && skuSuffix > 1 ? skuSuffix : ""}`;
  const planned = variants.map((v) => ({
    sku: [prefix, v.color && code(v.color), v.size && sizeCode(v.size)].filter(Boolean).join("-"),
    // Same as lib/variant-options parseOption for the Sanity doc below
    color: v.color ?? (hasSize ? "Size" : null),
    size: v.size ?? (hasColor ? "One Size" : "Default"),
    stock: v.stock as number,
  }));
  const unique = <T,>(list: T[]) => [...new Set(list)];
  const option = (v: (typeof variants)[number]) => [v.color, v.size].filter(Boolean).join(" ");
  const inventory = variants.map((v, i) => ({ _key: key(), option: option(v), sku: planned[i].sku, quantity: v.stock as number }));

  const sanityDoc: NewSanityProduct = {
    _id: crypto.randomUUID(),
    _type: "product",
    name,
    slug: { _type: "slug", current: slug },
    price: input.priceCents / 100,
    isActive: true,
    inStock: true,
    dropExclusive: true,
    publishedAt: new Date().toISOString(),
    ...(hasColor
      ? {
          variants: [
            { _key: key(), variantId: key(), name: "Color" as const, options: unique(variants.map((v) => v.color!)), inventory },
            ...(hasSize
              ? [{ _key: key(), variantId: key(), name: "Size" as const, options: unique(variants.map((v) => v.size!)) }]
              : []),
          ],
        }
      : hasSize
        ? { variants: [{ _key: key(), variantId: key(), name: "Size" as const, options: variants.map((v) => v.size!), inventory }] }
        : { totalInventory: planned[0].stock, sku: planned[0].sku }),
  };

  return { name, slug, priceCents: input.priceCents, sanityDoc, variants: planned };
}

// ---------------------------------------------------------------------------
// Add
// ---------------------------------------------------------------------------

interface Deps {
  db: PrismaClient;
  store: ProductCatalogStore;
  now?: () => Date;
}

export async function createPosProduct(deps: Deps, input: NewProductInput, { by }: { by: string | null }) {
  let plan = planNewProduct(input);
  const baseSlug = plan.slug;

  // A free web address: taken in Neon or in Sanity (drafts included)
  let slug = baseSlug;

  for (let n = 2; (await deps.db.product.count({ where: { slug } })) > 0 || (await deps.store.slugTaken(slug)); n++) {
    if (n > 50) throw new PosSaleError("product_exists", "Too many products with this name. Choose another name.");
    slug = `${baseSlug}-${n}`;
  }

  // Free SKUs (unique across every product): number the prefix until none is used
  const skusTaken = async () => (await deps.db.productVariant.count({ where: { sku: { in: plan.variants.map((v) => v.sku) } } })) > 0;

  for (let suffix = 2; await skusTaken(); suffix++) {
    if (suffix > 50) throw new PosSaleError("product_exists", "Couldn't find free SKUs for this product");
    plan = planNewProduct(input, { skuSuffix: suffix });
  }

  const doc: NewSanityProduct = {
    ...plan.sanityDoc,
    slug: { _type: "slug", current: slug },
    publishedAt: (deps.now ?? (() => new Date()))().toISOString(),
  };
  const fields = { product: slug, by };

  // Neon first, so the Sanity webhook that follows finds the product (by id) and keeps its stock
  await deps.db.product.create({
    data: {
      id: doc._id,
      slug,
      name: plan.name,
      price: plan.priceCents / 100,
      images: [],
      isActive: true,
      inStock: true,
      ProductVariant: { create: plan.variants.map((v) => ({ sku: v.sku, color: v.color, size: v.size, stock: v.stock })) },
    },
  });

  try {
    await deps.store.create(doc);
  } catch (error) {
    // No product in the Studio means no product: take the new rows back out
    await deps.db.product.delete({ where: { id: doc._id } }).catch(() => {});
    posLogError("product.create-failed", fields, error);
    throw new PosSaleError("product_failed", "Couldn't create the product in the Studio. Try again.");
  }

  posLog("product.created", {
    product: slug,
    variants: plan.variants.length,
    stock: plan.variants.reduce((sum, v) => sum + v.stock, 0),
    price: plan.priceCents / 100,
    by,
  });

  return { productId: doc._id, slug, name: plan.name, variants: plan.variants };
}

// ---------------------------------------------------------------------------
// Remove / restore
// ---------------------------------------------------------------------------

export async function removePosProduct(
  deps: Deps & { getPrices?: (slugs: string[]) => Promise<Map<string, number>> },
  { productId, scope = "pos" }: { productId: string; scope?: RemoveScope },
  { by }: { by: string | null },
): Promise<{ archiveId: string; scope: RemoveScope }> {
  if (scope !== "pos" && scope !== "everywhere") throw bad("Choose where to remove it from");

  const product =
    typeof productId === "string"
      ? await deps.db.product.findUnique({
          where: { id: productId },
          include: { ProductVariant: true, ProductArchive: { where: { restoredAt: null } } },
        })
      : null;

  if (!product) throw new PosSaleError("product_not_found", "Product not found");

  const open = product.ProductArchive[0];

  // Already removed: nothing to do, unless it should now come off the store too
  if (open && (open.scope === "everywhere" || scope === "pos")) return { archiveId: open.id, scope: open.scope as RemoveScope };

  if (scope === "everywhere") await switchStore(deps, product.slug, false, { by });

  const now = (deps.now ?? (() => new Date()))();

  if (open) {
    await deps.db.productArchive.update({ where: { id: open.id }, data: { scope } });
    posLog("product.removed", { product: product.slug, scope, by, was: "pos" });

    return { archiveId: open.id, scope };
  }

  const price = deps.getPrices ? (await deps.getPrices([product.slug])).get(product.slug) : undefined;
  const snapshot = {
    name: product.name,
    slug: product.slug,
    priceCents: price === undefined ? null : toCents(price),
    variants: [...product.ProductVariant].sort(compareVariants).map((v) => ({
      sku: v.sku,
      label: [v.color && v.color !== "Size" ? v.color : null, v.size].filter(Boolean).join(" "),
      stock: v.stock,
    })),
  };

  try {
    const entry = await deps.db.productArchive.create({
      data: { productId: product.id, scope, snapshot, archivedAt: now, archivedBy: by },
    });

    posLog("product.removed", { product: product.slug, scope, by });

    return { archiveId: entry.id, scope };
  } catch (error) {
    // Someone removed it at the same moment (one open entry per product)
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const existing = await deps.db.productArchive.findFirstOrThrow({ where: { productId: product.id, restoredAt: null } });

      return { archiveId: existing.id, scope: existing.scope as RemoveScope };
    }
    throw error;
  }
}

export async function restorePosProduct(deps: Deps, { archiveId }: { archiveId: string }, { by }: { by: string | null }) {
  const entry =
    typeof archiveId === "string" && /^[0-9a-f-]{36}$/i.test(archiveId)
      ? await deps.db.productArchive.findUnique({ where: { id: archiveId }, include: { Product: true } })
      : null;

  if (!entry) throw new PosSaleError("product_not_found", "That removed product wasn't found");
  if (entry.restoredAt) return { productId: entry.productId, slug: entry.Product.slug };

  if (entry.scope === "everywhere") await switchStore(deps, entry.Product.slug, true, { by });

  const now = (deps.now ?? (() => new Date()))();
  const { count } = await deps.db.productArchive.updateMany({
    where: { id: archiveId, restoredAt: null },
    data: { restoredAt: now, restoredBy: by },
  });

  if (count > 0) posLog("product.restored", { product: entry.Product.slug, scope: entry.scope, by });

  return { productId: entry.productId, slug: entry.Product.slug };
}

// Sanity first (the store reads it there), then Neon, which the webhook would also do
async function switchStore(deps: Deps, slug: string, isActive: boolean, { by }: { by: string | null }) {
  let found: boolean;

  try {
    found = await deps.store.setActive(slug, isActive);
  } catch (error) {
    posLogError(isActive ? "product.restore-failed" : "product.remove-failed", { product: slug, by }, error);
    throw new PosSaleError(
      "product_failed",
      `Couldn't ${isActive ? "put it back on" : "take it off"} the online store. Try again.`,
    );
  }

  if (!found) {
    posLog(isActive ? "product.restore-failed" : "product.remove-failed", { product: slug, by, reason: "not in the Studio" });
    throw new PosSaleError("product_failed", "This product isn't in the Studio, so the online store can't be changed");
  }

  await deps.db.product.update({ where: { slug }, data: { isActive } });
}

export interface ArchivedProduct {
  archiveId: string;
  productId: string;
  slug: string;
  name: string;
  scope: RemoveScope;
  archivedAt: string;
  archivedBy: string | null;
  /** Stock on hand now (all variants) */
  stock: number;
}

/** Products removed and not restored, newest first. */
export async function listArchivedProducts(db: PrismaClient): Promise<ArchivedProduct[]> {
  const entries = await db.productArchive.findMany({
    where: { restoredAt: null },
    include: { Product: { include: { ProductVariant: { select: { stock: true } } } } },
    orderBy: { archivedAt: "desc" },
  });

  return entries.map((entry) => ({
    archiveId: entry.id,
    productId: entry.productId,
    slug: entry.Product.slug,
    name: entry.Product.name,
    scope: entry.scope as RemoveScope,
    archivedAt: entry.archivedAt.toISOString(),
    archivedBy: entry.archivedBy,
    stock: entry.Product.ProductVariant.reduce((sum, v) => sum + v.stock, 0),
  }));
}
