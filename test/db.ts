import { PrismaClient } from "@/lib/generated/prisma";

/**
 * Prisma client for integration tests. Refuses to run against anything but a
 * local database, so a test can never truncate production Neon.
 * Start one with `scripts/test-db.sh` and export the TEST_DATABASE_URL it prints.
 */
// The app's own DATABASE_URL / DIRECT_URL as they were when the test run
// started. Some tests point the app's Prisma client at the test database by
// overwriting them, and every test file runs in the same process.
process.env.GS_ORIGINAL_DB_URLS ??= JSON.stringify([process.env.DATABASE_URL ?? "", process.env.DIRECT_URL ?? ""]);

export function testDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;

  if (!url) {
    throw new Error("TEST_DATABASE_URL is not set. Run scripts/test-db.sh and export the URL it prints.");
  }

  const host = new URL(url).hostname;

  const original: string[] = JSON.parse(process.env.GS_ORIGINAL_DB_URLS!);

  if (!["localhost", "127.0.0.1"].includes(host) || original.includes(url)) {
    throw new Error(`Refusing to run integration tests against ${host}: TEST_DATABASE_URL must be a local database.`);
  }

  return url;
}

export function createTestDb(): PrismaClient {
  return new PrismaClient({ datasources: { db: { url: testDatabaseUrl() } } });
}

/** Empties every table the tests write to. */
export async function resetDb(db: PrismaClient) {
  await db.$executeRawUnsafe(
    `TRUNCATE "PosPasskey", "PosPasskeyInvite", "PosLoginGuard", "ProductArchive", "StockHold", "WebhookLog", "OrderItem", "Order", "ProductVariant", "Product", "User" CASCADE`,
  );
}

/** A product with the given variants, e.g. { "HOODIE-M": 3 }. Returns variant ids by SKU. */
export async function seedProduct(
  db: PrismaClient,
  { slug, name = slug, stock, isActive = true }: { slug: string; name?: string; stock: Record<string, number>; isActive?: boolean },
) {
  const product = await db.product.create({
    data: { slug, name, price: 0, isActive, images: [`https://cdn.example/${slug}.jpg`] },
  });
  const ids: Record<string, string> = {};

  for (const [sku, qty] of Object.entries(stock)) {
    const variant = await db.productVariant.create({
      data: { productId: product.id, sku, size: sku.split("-").pop() || "Default", stock: qty },
    });

    ids[sku] = variant.id;
  }

  return { product, variantIds: ids };
}
