import { Prisma, type PrismaClient } from "@/lib/generated/prisma";

/**
 * Stock holds: stock set aside for a sale that is waiting for payment.
 *
 *   available = stock − sum(holds that haven't expired)
 *
 * A hold is deleted when its sale is paid (and the stock decremented) or
 * cancelled. An expired hold simply stops counting, so no cleanup job is
 * needed; expired rows are purged whenever a new sale starts.
 * See docs/pos-plan.md "Stock holds".
 */
export type Db = PrismaClient | Prisma.TransactionClient;

export class InsufficientStockError extends Error {
  constructor(public readonly shortages: Array<{ variantId: string; requested: number; available: number }>) {
    super("Not enough stock");
  }
}

/** Quantity held by unexpired holds, per variant. Variants with no holds are left out. */
export async function heldQuantities(db: Db, variantIds: string[], now: Date): Promise<Map<string, number>> {
  if (variantIds.length === 0) return new Map();

  const rows = await db.stockHold.groupBy({
    by: ["variantId"],
    where: { variantId: { in: variantIds }, expiresAt: { gt: now } },
    _sum: { quantity: true },
  });

  return new Map(rows.map((row) => [row.variantId, row._sum.quantity ?? 0]));
}

/** Stock minus active holds, never below zero, per variant. Unknown variants are left out. */
export async function availableStock(db: Db, variantIds: string[], now: Date): Promise<Map<string, number>> {
  if (variantIds.length === 0) return new Map();

  const [variants, held] = await Promise.all([
    db.productVariant.findMany({ where: { id: { in: variantIds } }, select: { id: true, stock: true } }),
    heldQuantities(db, variantIds, now),
  ]);

  return new Map(variants.map((v) => [v.id, Math.max(0, v.stock - (held.get(v.id) ?? 0))]));
}

/**
 * Holds stock for an order, inside the caller's transaction. The variant rows
 * are locked first (in a fixed order, so two sales can't deadlock), so two
 * phones selling the last unit at once can't both get it: the second waits,
 * then sees the first one's hold. Throws InsufficientStockError if short.
 */
export async function reserveStock(
  tx: Prisma.TransactionClient,
  {
    orderId,
    lines,
    expiresAt,
    now,
  }: { orderId: string; lines: Array<{ variantId: string; quantity: number }>; expiresAt: Date; now: Date },
) {
  const ids = [...new Set(lines.map((line) => line.variantId))].sort();

  // A plain array parameter, not Prisma.join: in the dev server a reloaded module
  // can hold a second copy of Prisma, whose join is then sent as JSON
  await tx.$queryRaw`SELECT id FROM "ProductVariant" WHERE id = ANY(${ids}::text[]) ORDER BY id FOR UPDATE`;

  const available = await availableStock(tx, ids, now);
  const shortages = lines
    .map((line) => ({ variantId: line.variantId, requested: line.quantity, available: available.get(line.variantId) ?? 0 }))
    .filter((line) => line.available < line.requested);

  if (shortages.length > 0) throw new InsufficientStockError(shortages);

  await tx.stockHold.createMany({
    data: lines.map((line) => ({ orderId, variantId: line.variantId, quantity: line.quantity, expiresAt })),
  });
}

export async function purgeExpiredHolds(db: Db, now: Date) {
  await db.stockHold.deleteMany({ where: { expiresAt: { lte: now } } });
}
