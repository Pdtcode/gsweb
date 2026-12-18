import { describe, expect, it, vi } from "vitest";

import { mapNeonOrderToSanity, upsertOrderInSanity, type NeonOrderWithRelations } from "@/lib/mappers/orderMapper";

const order = (over: Partial<NeonOrderWithRelations> = {}): NeonOrderWithRelations => ({
  id: "o1",
  orderNumber: "POS-1",
  userId: "u1",
  total: 89.25,
  status: "PROCESSING",
  stripePaymentIntentId: "pi_1",
  shippingFirstName: null,
  shippingLastName: null,
  shippingEmail: null,
  shippingPhone: null,
  shippingAddress: null,
  shippingCity: null,
  shippingState: null,
  shippingZipCode: null,
  shippingCountry: null,
  deliveryMethod: "inperson",
  pickupLocationId: null,
  pickupLocationName: null,
  shippingApartment: null,
  createdAt: new Date("2026-12-11T18:00:00Z"),
  updatedAt: new Date("2026-12-11T18:00:00Z"),
  User: { email: "walkin@pos.local", name: null },
  OrderItem: [],
  ...over,
});

describe("order mapper", () => {
  it("maps the sales channel and POS payment method", () => {
    expect(mapNeonOrderToSanity(order({ channel: "pos", paymentMethod: "stripe_app" }))).toMatchObject({
      channel: "pos",
      paymentMethod: "stripe_app",
    });
  });

  it("maps when a POS sale was refunded", () => {
    expect(mapNeonOrderToSanity(order({ status: "CANCELLED", refundedAt: new Date("2026-12-12T18:30:00Z") }))).toMatchObject({
      status: "CANCELLED",
      refundedAt: "2026-12-12T18:30:00.000Z",
    });
    expect(mapNeonOrderToSanity(order())).not.toHaveProperty("refundedAt");
  });

  it("maps who made a POS sale", () => {
    expect(mapNeonOrderToSanity(order({ posSoldBy: "Sam" }))).toMatchObject({ posSoldBy: "Sam" });
    expect(mapNeonOrderToSanity(order())).not.toHaveProperty("posSoldBy");
  });

  it("leaves the POS fields out for web orders that predate them", () => {
    const doc = mapNeonOrderToSanity(order());

    expect(doc).not.toHaveProperty("paymentMethod");
  });

  it("upserts with createIfNotExists + set, never createOrReplace", async () => {
    const commit = vi.fn(async () => ({}));
    const tx = { createIfNotExists: vi.fn(() => tx), patch: vi.fn(() => tx), commit };
    const client = { transaction: () => tx, createOrReplace: vi.fn(), getDocument: vi.fn(async () => undefined) };

    await upsertOrderInSanity(client as any, mapNeonOrderToSanity(order({ channel: "pos" })));

    expect(tx.createIfNotExists).toHaveBeenCalledWith({ _id: "orders.o1", _type: "order" });
    expect(client.createOrReplace).not.toHaveBeenCalled();
  });
});
