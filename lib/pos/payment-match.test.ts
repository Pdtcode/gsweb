import { describe, expect, it } from "vitest";

import { matchPayment, type PaymentCandidate } from "@/lib/pos/payment-match";

const payment = (over: Partial<PaymentCandidate> = {}): PaymentCandidate => ({
  id: "pi_1",
  amount: 8400,
  currency: "usd",
  status: "succeeded",
  created: 1_765_454_400,
  paymentMethodTypes: ["card_present"],
  chargeId: "ch_1",
  cardBrand: "visa",
  last4: "4242",
  ...over,
});

describe("matching a Stripe app payment to a POS sale", () => {
  it("matches the one succeeded card-present payment for the exact total", () => {
    const result = matchPayment({ candidates: [payment()], totalCents: 8400, linkedIds: new Set() });

    expect(result).toEqual({ kind: "matched", payment: payment() });
  });

  it("ignores payments with another amount, not succeeded, online cards or another currency", () => {
    const result = matchPayment({
      candidates: [
        payment({ id: "pi_a", amount: 8401 }),
        payment({ id: "pi_b", status: "requires_payment_method" }),
        payment({ id: "pi_c", paymentMethodTypes: ["card"] }),
        payment({ id: "pi_d", currency: "cad" }),
      ],
      totalCents: 8400,
      linkedIds: new Set(),
    });

    expect(result).toEqual({ kind: "none" });
  });

  it("never reuses a payment already linked to another order", () => {
    const result = matchPayment({ candidates: [payment()], totalCents: 8400, linkedIds: new Set(["pi_1"]) });

    expect(result).toEqual({ kind: "none" });
  });

  it("asks staff to choose when two payments match, instead of guessing", () => {
    const result = matchPayment({
      candidates: [payment({ id: "pi_1" }), payment({ id: "pi_2", last4: "1111" })],
      totalCents: 8400,
      linkedIds: new Set(),
    });

    expect(result.kind).toBe("choose");
    expect(result.kind === "choose" && result.options.map((p) => p.id)).toEqual(["pi_1", "pi_2"]);
  });

  it("uses the payment staff picked, but only if it is eligible", () => {
    const candidates = [payment({ id: "pi_1" }), payment({ id: "pi_2" })];

    expect(matchPayment({ candidates, totalCents: 8400, linkedIds: new Set(), chosenId: "pi_2" })).toEqual({
      kind: "matched",
      payment: candidates[1],
    });
    expect(matchPayment({ candidates, totalCents: 8400, linkedIds: new Set(["pi_2"]), chosenId: "pi_2" })).toEqual({
      kind: "invalid_choice",
    });
    expect(matchPayment({ candidates, totalCents: 8400, linkedIds: new Set(), chosenId: "pi_9" })).toEqual({
      kind: "invalid_choice",
    });
  });
});
