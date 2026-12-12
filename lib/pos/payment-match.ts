/**
 * Finding the Stripe Dashboard app payment that belongs to a POS sale.
 *
 * The Stripe app records an amount, not our order, so a payment is matched by:
 * succeeded, card-present (a tap, not an online card), USD, the exact total,
 * and not already linked to another order. Two matches are never guessed
 * between: staff pick one.
 */
export interface PaymentCandidate {
  id: string;
  amount: number;
  currency: string;
  status: string;
  /** Unix seconds */
  created: number;
  paymentMethodTypes: string[];
  chargeId: string | null;
  cardBrand?: string | null;
  last4?: string | null;
}

export type MatchResult =
  | { kind: "matched"; payment: PaymentCandidate }
  | { kind: "none" }
  | { kind: "choose"; options: PaymentCandidate[] }
  | { kind: "invalid_choice" };

export function matchPayment({
  candidates,
  totalCents,
  linkedIds,
  chosenId,
}: {
  candidates: PaymentCandidate[];
  totalCents: number;
  linkedIds: Set<string>;
  chosenId?: string;
}): MatchResult {
  const eligible = candidates.filter(
    (p) =>
      p.status === "succeeded" &&
      p.currency === "usd" &&
      p.amount === totalCents &&
      p.paymentMethodTypes.includes("card_present") &&
      !linkedIds.has(p.id),
  );

  if (chosenId) {
    const chosen = eligible.find((p) => p.id === chosenId);

    return chosen ? { kind: "matched", payment: chosen } : { kind: "invalid_choice" };
  }

  if (eligible.length === 0) return { kind: "none" };
  if (eligible.length === 1) return { kind: "matched", payment: eligible[0] };

  return { kind: "choose", options: [...eligible].sort((a, b) => a.created - b.created || a.id.localeCompare(b.id)) };
}
