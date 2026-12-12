import { describe, expect, it, vi } from "vitest";

import { stripeAppGateway, stripeCheckoutGateway, toCandidate } from "@/lib/pos/stripe-gateway";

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

  it("refunds the whole payment, idempotent per order", async () => {
    const create = vi.fn(async () => ({ id: "re_1" }));
    const gateway = stripeAppGateway({ refunds: { create, list: vi.fn() } } as any);

    expect(await gateway.refund({ paymentIntentId: "pi_tap", orderId: "o1", orderNumber: "POS-1" })).toEqual({ id: "re_1" });
    expect(create).toHaveBeenCalledWith(
      { payment_intent: "pi_tap", metadata: { order_id: "o1", order_number: "POS-1", channel: "pos" } },
      { idempotencyKey: "pos-refund-o1" },
    );
  });

  it("treats a payment already refunded in the Dashboard as refunded", async () => {
    const create = vi.fn(async () => {
      throw Object.assign(new Error("Charge ch_tap has already been refunded."), { code: "charge_already_refunded" });
    });
    const list = vi.fn(async () => ({ data: [{ id: "re_dashboard" }] }));
    const gateway = stripeAppGateway({ refunds: { create, list } } as any);

    expect(await gateway.refund({ paymentIntentId: "pi_tap", orderId: "o1", orderNumber: "POS-1" })).toEqual({
      id: "re_dashboard",
    });
    expect(list).toHaveBeenCalledWith({ payment_intent: "pi_tap", limit: 1 });
  });

  it("takes back whatever is left of the order's transfers, once each", async () => {
    const list = vi.fn(async () => ({
      data: [
        { id: "tr_1", amount: 8500, amount_reversed: 0 },
        { id: "tr_old", amount: 300, amount_reversed: 300 },
        { id: "tr_part", amount: 1000, amount_reversed: 400 },
      ],
    }));
    const createReversal = vi.fn(async (id: string) => ({ id: `trr_${id}` }));
    const gateway = stripeAppGateway({ transfers: { list, createReversal } } as any);

    expect(await gateway.reverseTransfers({ orderId: "o1", orderNumber: "POS-1" })).toEqual({
      reversalIds: ["trr_tr_1", "trr_tr_part"],
    });
    expect(list).toHaveBeenCalledWith({ transfer_group: "POS-1", limit: 100 });
    expect(createReversal).toHaveBeenCalledTimes(2);
    expect(createReversal).toHaveBeenCalledWith(
      "tr_1",
      { amount: 8500, metadata: { order_id: "o1", order_number: "POS-1", channel: "pos" } },
      { idempotencyKey: "pos-reversal-tr_1" },
    );
    expect(createReversal).toHaveBeenCalledWith("tr_part", expect.objectContaining({ amount: 600 }), {
      idempotencyKey: "pos-reversal-tr_part",
    });
  });
});

describe("Stripe Checkout for QR sales", () => {
  const args = {
    orderId: "o1",
    orderNumber: "POS-1",
    lines: [
      { name: "Hoodie (Blue / L)", unitAmountCents: 8000, quantity: 1 },
      { name: "Sticker", unitAmountCents: 500, quantity: 2 },
    ],
    serviceFeeCents: 450,
    applicationFeeCents: 450,
    destination: "acct_client",
    expiresAt: new Date(1_765_476_000_000),
    successUrl: "https://shop.test/pos/thanks",
  };

  it("creates a card-only Checkout page: items plus the fee, fee kept, rest sent to the client", async () => {
    const create = vi.fn(async () => ({ id: "cs_1", url: "https://checkout.stripe.com/c/cs_1" }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { create } } } as any);

    expect(await gateway.create(args)).toEqual({ id: "cs_1", url: "https://checkout.stripe.com/c/cs_1" });
    expect(create).toHaveBeenCalledWith(
      {
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          { quantity: 1, price_data: { currency: "usd", unit_amount: 8000, product_data: { name: "Hoodie (Blue / L)" } } },
          { quantity: 2, price_data: { currency: "usd", unit_amount: 500, product_data: { name: "Sticker" } } },
          { quantity: 1, price_data: { currency: "usd", unit_amount: 450, product_data: { name: "Service fee" } } },
        ],
        expires_at: 1_765_476_000,
        success_url: "https://shop.test/pos/thanks",
        client_reference_id: "o1",
        metadata: { order_id: "o1", order_number: "POS-1", channel: "pos" },
        payment_intent_data: {
          application_fee_amount: 450,
          transfer_data: { destination: "acct_client" },
          transfer_group: "POS-1",
          description: "Grail Seekers POS-1",
          metadata: { pos_order_id: "o1", order_number: "POS-1", channel: "pos" },
        },
      },
      { idempotencyKey: "pos-checkout-o1" },
    );
  });

  it("keeps the whole payment on the platform when no client account is set", async () => {
    const create = vi.fn(async () => ({ id: "cs_1", url: "u" }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { create } } } as any);

    await gateway.create({ ...args, destination: undefined });

    const params = (create.mock.calls[0] as any)[0];

    expect(params.payment_intent_data).not.toHaveProperty("application_fee_amount");
    expect(params.payment_intent_data).not.toHaveProperty("transfer_data");
  });

  it("reads a session's state", async () => {
    const retrieve = vi.fn(async () => ({ status: "complete", payment_status: "paid", payment_intent: "pi_1", url: null }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { retrieve } } } as any);

    expect(await gateway.get("cs_1")).toEqual({ status: "complete", paid: true, paymentIntentId: "pi_1", url: null });
  });

  it("reports a session that was paid before it could be closed", async () => {
    const expire = vi.fn(async () => {
      throw new Error("Only Checkout Sessions with a status of `open` can be expired.");
    });
    const retrieve = vi.fn(async () => ({ status: "complete", payment_status: "paid", payment_intent: { id: "pi_1" }, url: null }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { expire, retrieve } } } as any);

    expect(await gateway.expire("cs_1")).toMatchObject({ status: "complete", paid: true, paymentIntentId: "pi_1" });
  });

  it("passes on a failure to close a session that is still open", async () => {
    const expire = vi.fn(async () => {
      throw new Error("Stripe down");
    });
    const retrieve = vi.fn(async () => ({ status: "open", payment_status: "unpaid", payment_intent: null, url: "u" }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { expire, retrieve } } } as any);

    await expect(gateway.expire("cs_1")).rejects.toThrow("Stripe down");
  });
});
