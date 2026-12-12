import { describe, expect, it, vi } from "vitest";

import { stripeAppGateway, toCandidate } from "@/lib/pos/stripe-gateway";

const tapPayment = {
  id: "pi_tap",
  amount: 8925,
  currency: "usd",
  status: "succeeded",
  created: 1_765_476_000,
  payment_method_types: ["card_present"],
  latest_charge: {
    id: "ch_tap",
    payment_method_details: { type: "card_present", card_present: { brand: "visa", last4: "4242" } },
  },
};

describe("Stripe payments as match candidates", () => {
  it("reads the charge and card from a Tap to Pay payment", () => {
    expect(toCandidate(tapPayment as any)).toEqual({
      id: "pi_tap",
      amount: 8925,
      currency: "usd",
      status: "succeeded",
      created: 1_765_476_000,
      paymentMethodTypes: ["card_present"],
      chargeId: "ch_tap",
      cardBrand: "visa",
      last4: "4242",
    });
  });

  it("copes with an unexpanded or missing charge", () => {
    expect(toCandidate({ ...tapPayment, latest_charge: "ch_x" } as any)).toMatchObject({ chargeId: "ch_x", last4: null });
    expect(toCandidate({ ...tapPayment, latest_charge: null } as any)).toMatchObject({ chargeId: null });
  });
});

describe("Stripe gateway", () => {
  it("lists payments since the given time with their charges", async () => {
    const list = vi.fn(() => ({
      async *[Symbol.asyncIterator]() {
        yield tapPayment;
      },
    }));
    const gateway = stripeAppGateway({ paymentIntents: { list }, transfers: { create: vi.fn() } } as any);

    const payments = await gateway.listRecent(new Date(1_765_475_700_000));

    expect(list).toHaveBeenCalledWith({ created: { gte: 1_765_475_700 }, limit: 100, expand: ["data.latest_charge"] });
    expect(payments.map((p) => p.id)).toEqual(["pi_tap"]);
  });

  it("makes the transfer idempotent per order and ties it to the charge", async () => {
    const create = vi.fn(async () => ({ id: "tr_1" }));
    const gateway = stripeAppGateway({ paymentIntents: { list: vi.fn() }, transfers: { create } } as any);

    await gateway.transfer({
      amountCents: 8500,
      destination: "acct_client",
      sourceTransaction: "ch_tap",
      orderId: "o1",
      orderNumber: "POS-1",
    });

    expect(create).toHaveBeenCalledWith(
      {
        amount: 8500,
        currency: "usd",
        destination: "acct_client",
        source_transaction: "ch_tap",
        transfer_group: "POS-1",
        metadata: { order_id: "o1", order_number: "POS-1", channel: "pos" },
      },
      { idempotencyKey: "pos-transfer-o1" },
    );
  });
});
