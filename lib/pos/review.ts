/**
 * What the reader shows when the customer reviews the order before paying
 * (Stripe "collect inputs": a title, a text description and our Pay / Cancel
 * buttons). Stripe allows 40 characters of title, 500 of description and 30
 * per button, so a big order is shortened, always keeping the total.
 */

export const REVIEW_TITLE = "Review your order";
export const REVIEW_DESCRIPTION_MAX = 500;
const LINE_MAX = 80;
// A thin rule: the description is plain text, so the line is drawn with characters
export const REVIEW_RULE = "──────────────────";

export interface ReviewSale {
  items: Array<{ name: string; unitAmountCents: number; quantity: number }>;
  discount: { name: string; amountCents: number } | null;
  serviceFeeCents: number;
  totalCents: number;
}

const usd = (cents: number) => `$${(cents / 100).toFixed(2)}`;

function line(label: string, amount: string) {
  const room = LINE_MAX - amount.length - 2;
  const text = label.length > room ? `${label.slice(0, room - 1)}…` : label;

  return `${text}  ${amount}`;
}

export function reviewScreen(sale: ReviewSale) {
  // A quantity only when there's more than one, so a single item reads as just its name
  const items = sale.items.map((item) =>
    line(item.quantity > 1 ? `${item.name} × ${item.quantity}` : item.name, usd(item.unitAmountCents * item.quantity)),
  );
  const subtotalCents = sale.items.reduce((sum, item) => sum + item.unitAmountCents * item.quantity, 0);
  // Like a receipt: items, a rule, subtotal, discount and fee, a rule, then the total
  const tail = [
    REVIEW_RULE,
    line("Subtotal", usd(subtotalCents)),
    ...(sale.discount ? [line(sale.discount.name, `−${usd(sale.discount.amountCents)}`)] : []),
    ...(sale.serviceFeeCents > 0 ? [line("Service fee", usd(sale.serviceFeeCents))] : []),
    REVIEW_RULE,
    `Total  ${usd(sale.totalCents)}`,
  ];
  const build = (shown: string[], hidden: number) =>
    [...shown, ...(hidden > 0 ? [`+ ${hidden} more item${hidden === 1 ? "" : "s"}`] : []), ...tail].join("\n");

  // Drop items from the end until it fits; the count of the rest says what's missing
  let shown = items.length;
  let description = build(items, 0);

  while (description.length > REVIEW_DESCRIPTION_MAX && shown > 0) {
    shown -= 1;
    const hidden = sale.items.slice(shown).reduce((sum, item) => sum + item.quantity, 0);

    description = build(items.slice(0, shown), hidden);
  }

  return { title: REVIEW_TITLE, description, payLabel: `Pay ${usd(sale.totalCents)}` };
}
