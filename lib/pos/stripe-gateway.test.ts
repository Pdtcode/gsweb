import { describe, expect, it, vi } from "vitest";

import { ReaderUnavailableError } from "@/lib/pos/reader";
import { stripeAppGateway, stripeCheckoutGateway, stripeReaderGateway, toCandidate } from "@/lib/pos/stripe-gateway";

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

  it("leaves out payments that belong to QR or card-reader sales, so Mark paid can't take them", async () => {
    const list = vi.fn(() => ({
      async *[Symbol.asyncIterator]() {
        yield tapPayment;
        yield { ...tapPayment, id: "pi_reader", metadata: { channel: "pos", pos_order_id: "o1" } };
      },
    }));
    const gateway = stripeAppGateway({ paymentIntents: { list }, transfers: { create: vi.fn() } } as any);

    expect((await gateway.listRecent(new Date())).map((p) => p.id)).toEqual(["pi_tap"]);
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

  it("creates a card-only session for our own pay page: items plus the fee, fee kept, rest sent to the client", async () => {
    const create = vi.fn(async () => ({ id: "cs_1", url: null, client_secret: "cs_1_secret" }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { create } } } as any);

    expect(await gateway.create(args)).toEqual({ id: "cs_1", url: null, clientSecret: "cs_1_secret" });
    expect(create).toHaveBeenCalledWith(
      {
        mode: "payment",
        // Rendered on /pos/pay/<id> with Stripe Elements (Apple Pay / Google Pay button)
        ui_mode: "custom",
        payment_method_types: ["card"],
        line_items: [
          { quantity: 1, price_data: { currency: "usd", unit_amount: 8000, product_data: { name: "Hoodie (Blue / L)" } } },
          { quantity: 2, price_data: { currency: "usd", unit_amount: 500, product_data: { name: "Sticker" } } },
          { quantity: 1, price_data: { currency: "usd", unit_amount: 450, product_data: { name: "Service fee" } } },
        ],
        expires_at: 1_765_476_000,
        return_url: "https://shop.test/pos/thanks",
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
    const create = vi.fn(async () => ({ id: "cs_1", url: null, client_secret: "s" }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { create } } } as any);

    await gateway.create({ ...args, destination: undefined });

    const params = (create.mock.calls[0] as any)[0];

    expect(params.payment_intent_data).not.toHaveProperty("application_fee_amount");
    expect(params.payment_intent_data).not.toHaveProperty("transfer_data");
  });

  it("reads a session's state", async () => {
    const retrieve = vi.fn(async () => ({ status: "complete", payment_status: "paid", payment_intent: "pi_1", url: null, client_secret: null }));
    const gateway = stripeCheckoutGateway({ checkout: { sessions: { retrieve } } } as any);

    expect(await gateway.get("cs_1")).toEqual({ status: "complete", paid: true, paymentIntentId: "pi_1", url: null, clientSecret: null });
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

describe("Stripe smart readers for reader sales", () => {
  function fakeStripe(overrides: { intent?: object; reader?: object } = {}) {
    const intent = { id: "pi_r", status: "requires_payment_method", ...overrides.intent };
    const reader = {
      id: "tmr_1",
      action: { type: "process_payment_intent", status: "in_progress", process_payment_intent: { payment_intent: "pi_r" } },
      ...overrides.reader,
    };

    return {
      paymentIntents: {
        create: vi.fn(async () => ({ id: "pi_r" })),
        retrieve: vi.fn(async () => intent),
        cancel: vi.fn(async () => ({ ...intent, status: "canceled" })),
      },
      terminal: {
        readers: {
          list: vi.fn(async () => ({
            data: [
              { id: "tmr_1", label: "Counter", status: "online", device_type: "bbpos_wisepos_e", serial_number: "WSC1" },
              { id: "tmr_2", label: "Phone", status: "online", device_type: "stripe_m2", serial_number: "M2" },
            ],
          })),
          retrieve: vi.fn(async () => reader),
          setReaderDisplay: vi.fn(async () => reader),
          processPaymentIntent: vi.fn(async () => reader),
          collectInputs: vi.fn(async () => reader),
          cancelAction: vi.fn(async () => reader),
        },
      },
    };
  }

  const link = { readerId: "tmr_1", paymentIntentId: "pi_r" };

  it("creates an in-person card payment: fee kept, rest sent to the client, idempotent per order", async () => {
    const stripe = fakeStripe();

    await stripeReaderGateway(stripe as any).createPayment({
      orderId: "o1",
      orderNumber: "POS-1",
      amountCents: 8925,
      applicationFeeCents: 425,
      destination: "acct_client",
    });

    expect(stripe.paymentIntents.create).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: 8925,
        currency: "usd",
        payment_method_types: ["card_present"],
        capture_method: "automatic",
        application_fee_amount: 425,
        transfer_data: { destination: "acct_client" },
        transfer_group: "POS-1",
        metadata: { pos_order_id: "o1", order_number: "POS-1", channel: "pos" },
      }),
      { idempotencyKey: "pos-reader-o1" },
    );
  });

  it("lists only readers our server can drive (smart readers, not Bluetooth ones)", async () => {
    const readers = await stripeReaderGateway(fakeStripe() as any).listReaders();

    expect(readers).toEqual([{ id: "tmr_1", label: "Counter", status: "online", deviceType: "bbpos_wisepos_e" }]);
  });

  it("asks the reader to collect straight away, with no cart screen first", async () => {
    const stripe = fakeStripe();

    await stripeReaderGateway(stripe as any).collect(link);

    // The card prompt replaces a cart screen at once, so showing one only cost a round trip to the reader
    expect(stripe.terminal.readers.setReaderDisplay).not.toHaveBeenCalled();
    expect(stripe.terminal.readers.processPaymentIntent).toHaveBeenCalledWith("tmr_1", { payment_intent: "pi_r" });
  });

  describe("the cart on the reader while a sale is rung up", () => {
    const cart = {
      readerId: "tmr_1",
      lines: [{ name: "Hoodie (M)", unitAmountCents: 8000, quantity: 2 }],
      serviceFeeCents: 400,
      discount: { name: "Pop-up $5 off", amountCents: 500 },
      totalCents: 15900,
    };

    it("shows only the products (no \"1 Service fee\" line), with the total including the discount and fee", async () => {
      const stripe = fakeStripe({ reader: { action: null } });

      expect(await stripeReaderGateway(stripe as any).showCart(cart)).toBe("shown");
      expect(stripe.terminal.readers.setReaderDisplay).toHaveBeenCalledWith("tmr_1", {
        type: "cart",
        cart: {
          currency: "usd",
          line_items: [
            { description: "Hoodie (M)", amount: 8000, quantity: 2 },
          ],
          total: 15900,
        },
      });
    });

    it("never covers a payment the reader is already taking", async () => {
      const stripe = fakeStripe();

      expect(await stripeReaderGateway(stripe as any).showCart(cart)).toBe("busy");
      expect(stripe.terminal.readers.setReaderDisplay).not.toHaveBeenCalled();
    });

    it("clears the cart when the sale is emptied", async () => {
      const stripe = fakeStripe({ reader: { action: { type: "set_reader_display", status: "succeeded" } } });

      await stripeReaderGateway(stripe as any).clearCart("tmr_1");

      expect(stripe.terminal.readers.cancelAction).toHaveBeenCalledWith("tmr_1");
    });

    it("never cancels a payment when clearing the cart", async () => {
      const stripe = fakeStripe();

      await stripeReaderGateway(stripe as any).clearCart("tmr_1");

      expect(stripe.terminal.readers.cancelAction).not.toHaveBeenCalled();
    });
  });

  it.each([
    ["terminal_reader_offline", /offline/],
    ["terminal_reader_busy", /busy/],
    ["terminal_reader_timeout", /didn't respond/],
    ["resource_missing", /isn't on this Stripe account/],
  ])("explains a reader that can't collect (%s)", async (code, message) => {
    const stripe = fakeStripe();

    stripe.terminal.readers.processPaymentIntent.mockRejectedValueOnce(Object.assign(new Error(code), { code }));

    const attempt = stripeReaderGateway(stripe as any).collect(link);

    await expect(attempt).rejects.toBeInstanceOf(ReaderUnavailableError);
    await expect(attempt).rejects.toThrow(message);
  });

  it("reads the payment's state from the payment and the reader", async () => {
    const state = (overrides: Parameters<typeof fakeStripe>[0]) => stripeReaderGateway(fakeStripe(overrides) as any).get(link);

    expect(await state({})).toEqual({ status: "waiting", failureMessage: null });
    expect(await state({ intent: { status: "succeeded" } })).toEqual({ status: "succeeded", failureMessage: null });
    expect(await state({ intent: { status: "canceled" } })).toEqual({ status: "canceled", failureMessage: null });
    expect(await state({ intent: { status: "processing" } })).toEqual({ status: "waiting", failureMessage: null });
    expect(
      await state({
        reader: {
          action: {
            type: "process_payment_intent",
            status: "failed",
            failure_message: "Your card was declined.",
            process_payment_intent: { payment_intent: "pi_r" },
          },
        },
      }),
    ).toEqual({ status: "failed", failureMessage: "Your card was declined." });
    // The reader moved on to something else
    expect(await state({ reader: { action: null } })).toMatchObject({ status: "failed" });
  });

  const reviewAction = (status: string, extra: object = {}) => ({
    type: "collect_inputs",
    status,
    collect_inputs: { metadata: { pos_order_id: "o1", pos_payment_intent: "pi_r" }, inputs: [{ type: "selection", selection: { id: null } }] },
    ...extra,
  });

  it("shows the review with Pay and Cancel buttons the customer must answer, tagged with the sale", async () => {
    const stripe = fakeStripe();

    await stripeReaderGateway(stripe as any).review({
      ...link,
      orderId: "o1",
      title: "Review your order",
      description: "1 × Tee  $45.00",
      payLabel: "Pay $47.00",
    });

    expect(stripe.terminal.readers.collectInputs).toHaveBeenCalledWith("tmr_1", {
      inputs: [
        {
          type: "selection",
          required: true,
          custom_text: { title: "Review your order", description: "1 × Tee  $45.00" },
          selection: {
            choices: [
              { id: "pay", text: "Pay $47.00", style: "primary" },
              { id: "cancel", text: "Cancel", style: "secondary" },
            ],
          },
        },
      ],
      metadata: { pos_order_id: "o1", pos_payment_intent: "pi_r" },
    });
    expect(stripe.terminal.readers.processPaymentIntent).not.toHaveBeenCalled();
  });

  it("explains a reader that can't show the review (offline, busy)", async () => {
    const stripe = fakeStripe();

    stripe.terminal.readers.collectInputs.mockRejectedValueOnce(Object.assign(new Error("offline"), { code: "terminal_reader_offline" }));

    await expect(
      stripeReaderGateway(stripe as any).review({ ...link, orderId: "o1", title: "t", description: "d", payLabel: "Pay $1.00" }),
    ).rejects.toThrow(ReaderUnavailableError);
  });

  it("reads the customer's answer on the review", async () => {
    const state = (action: object) => stripeReaderGateway(fakeStripe({ reader: { action } }) as any).get(link);
    const answered = (id: string) =>
      reviewAction("succeeded", {
        collect_inputs: { metadata: { pos_payment_intent: "pi_r" }, inputs: [{ type: "selection", selection: { id } }] },
      });

    expect(await state(reviewAction("in_progress"))).toEqual({ status: "reviewing", failureMessage: null });
    expect(await state(answered("pay"))).toEqual({ status: "approved", failureMessage: null });
    expect(await state(answered("cancel"))).toEqual({ status: "declined", failureMessage: null });
    expect(await state(reviewAction("failed", { failure_code: "collect_inputs_timeout" }))).toEqual({
      status: "failed",
      stage: "review",
      failureMessage: "The customer didn't tap Pay within 2 minutes.",
    });
    // A review for another sale isn't ours
    expect(
      await state(reviewAction("in_progress", { collect_inputs: { metadata: { pos_payment_intent: "pi_other" }, inputs: [] } })),
    ).toMatchObject({ status: "failed", failureMessage: "The reader isn't asking for this payment any more." });
  });

  it("never covers a review with the live cart", async () => {
    const stripe = fakeStripe({ reader: { action: reviewAction("in_progress") } });

    expect(
      await stripeReaderGateway(stripe as any).showCart({ readerId: "tmr_1", lines: [], serviceFeeCents: 0, totalCents: 100 }),
    ).toBe("busy");
    expect(stripe.terminal.readers.setReaderDisplay).not.toHaveBeenCalled();
  });

  it("cancelling during the review takes it off the reader", async () => {
    const stripe = fakeStripe({ reader: { action: reviewAction("in_progress") } });

    await stripeReaderGateway(stripe as any).cancel(link);

    expect(stripe.terminal.readers.cancelAction).toHaveBeenCalledWith("tmr_1");
    expect(stripe.paymentIntents.cancel).toHaveBeenCalledWith("pi_r");
  });

  it("cancels: stops the reader, then the payment", async () => {
    const stripe = fakeStripe();

    expect(await stripeReaderGateway(stripe as any).cancel(link)).toEqual({ status: "canceled", failureMessage: null });
    expect(stripe.terminal.readers.cancelAction).toHaveBeenCalledWith("tmr_1");
    expect(stripe.paymentIntents.cancel).toHaveBeenCalledWith("pi_r");
  });

  it("reports a payment approved before it could be cancelled", async () => {
    const stripe = fakeStripe({ intent: { status: "succeeded" } });

    stripe.paymentIntents.cancel.mockRejectedValueOnce(new Error("already succeeded"));

    expect(await stripeReaderGateway(stripe as any).cancel(link)).toMatchObject({ status: "succeeded" });
  });

  it("doesn't stop a reader that is busy with a different payment", async () => {
    const stripe = fakeStripe({
      reader: { action: { type: "process_payment_intent", status: "in_progress", process_payment_intent: { payment_intent: "pi_other" } } },
    });

    await stripeReaderGateway(stripe as any).cancel(link);

    expect(stripe.terminal.readers.cancelAction).not.toHaveBeenCalled();
    expect(stripe.paymentIntents.cancel).toHaveBeenCalledWith("pi_r");
  });
});
