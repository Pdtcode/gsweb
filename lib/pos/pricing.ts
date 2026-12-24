import { calculateServiceFee } from "@/lib/service-fee";

export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
}

export interface SalePrice {
  subtotalCents: number;
  /** Taken off the items (a POS discount); 0 without one */
  discountCents: number;
  /** The platform's 5% fee, the same as a web order's service fee */
  serviceFeeCents: number;
  /** What the customer pays */
  totalCents: number;
  /** What the client receives: everything except the platform's fee */
  clientShareCents: number;
}

/**
 * Totals for a POS sale, in cents. Prices always come from the server (Sanity),
 * never from the POS page. A POS discount (lib/pos/discounts.ts) comes off the
 * items; the service fee stays 5% of the price before the discount, like web
 * checkout with a promo code. Promo codes and Spend & Save don't apply at the POS.
 */
export function priceSale(
  lines: PricedLine[],
  discountCents = 0,
  // Cash sales carry no service fee: nothing goes through Stripe to split it off
  { serviceFee = true }: { serviceFee?: boolean } = {},
): SalePrice {
  if (lines.length === 0) throw new Error("A sale needs at least one item");

  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      throw new Error("Every item needs a whole quantity of at least 1");
    }
    if (!Number.isInteger(line.unitPriceCents) || line.unitPriceCents < 0) {
      throw new Error("Prices must be whole cents");
    }
  }

  const subtotalCents = lines.reduce((sum, line) => sum + line.unitPriceCents * line.quantity, 0);

  if (!Number.isInteger(discountCents) || discountCents < 0 || discountCents > subtotalCents) {
    throw new Error("A discount must be whole cents, no more than the items");
  }

  const serviceFeeCents = serviceFee ? Math.round(calculateServiceFee(subtotalCents / 100).finalServiceFee * 100) : 0;
  const totalCents = subtotalCents - discountCents + serviceFeeCents;

  return { subtotalCents, discountCents, serviceFeeCents, totalCents, clientShareCents: totalCents - serviceFeeCents };
}

export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}
