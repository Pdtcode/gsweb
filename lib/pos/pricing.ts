import { calculateServiceFee } from "@/lib/service-fee";

export interface PricedLine {
  unitPriceCents: number;
  quantity: number;
}

export interface SalePrice {
  subtotalCents: number;
  /** The platform's 5% fee, the same as a web order's service fee */
  serviceFeeCents: number;
  /** What the customer pays */
  totalCents: number;
  /** What the client receives: everything except the platform's fee */
  clientShareCents: number;
}

/**
 * Totals for a POS sale, in cents. Prices always come from the server (Sanity),
 * never from the POS page. Promo codes and Spend & Save don't apply at the POS
 * yet (docs/pos-plan.md, decision 3).
 */
export function priceSale(lines: PricedLine[]): SalePrice {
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
  const serviceFeeCents = Math.round(calculateServiceFee(subtotalCents / 100).finalServiceFee * 100);
  const totalCents = subtotalCents + serviceFeeCents;

  return { subtotalCents, serviceFeeCents, totalCents, clientShareCents: totalCents - serviceFeeCents };
}

export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}
