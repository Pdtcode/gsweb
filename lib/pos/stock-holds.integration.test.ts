import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb, seedProduct } from "@/test/db";
import { availableStock, heldQuantities } from "@/lib/pos/stock-holds";

const db = createTestDb();
const now = new Date("2026-12-11T18:00:00Z");
const inMinutes = (n: number) => new Date(now.getTime() + n * 60_000);

let variantId: string;
let orderId: string;

beforeEach(async () => {
  await resetDb(db);
  const { variantIds } = await seedProduct(db, { slug: "tee", stock: { "TEE-M": 4 } });

  variantId = variantIds["TEE-M"];
  const user = await db.user.create({ data: { email: "walkin@pos.local" } });
  const order = await db.order.create({ data: { orderNumber: "POS-T", userId: user.id, total: 10 } });

  orderId = order.id;
});

afterAll(async () => {
  await db.$disconnect();
});

describe("available stock", () => {
  it("is stock minus active holds", async () => {
    await db.stockHold.create({ data: { variantId, orderId, quantity: 3, expiresAt: inMinutes(10) } });

    expect((await heldQuantities(db, [variantId], now)).get(variantId)).toBe(3);
    expect((await availableStock(db, [variantId], now)).get(variantId)).toBe(1);
  });

  it("ignores expired holds", async () => {
    await db.stockHold.create({ data: { variantId, orderId, quantity: 3, expiresAt: inMinutes(-1) } });

    expect((await availableStock(db, [variantId], now)).get(variantId)).toBe(4);
  });

  it("never goes below zero", async () => {
    await db.productVariant.update({ where: { id: variantId }, data: { stock: 1 } });
    await db.stockHold.create({ data: { variantId, orderId, quantity: 3, expiresAt: inMinutes(10) } });

    expect((await availableStock(db, [variantId], now)).get(variantId)).toBe(0);
  });

  it("leaves out variants that don't exist", async () => {
    expect((await availableStock(db, ["missing"], now)).has("missing")).toBe(false);
  });
});
