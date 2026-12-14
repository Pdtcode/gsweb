/**
 * POS discounts: made by the owner in the POS Admin screen (or the Studio,
 * Store Setup → POS Discounts), no code needed. Each one either applies by
 * itself to every sale it fits ("auto") or is picked by staff at the till
 * ("pick"). Optional dates limit it to an event, a minimum spend to bigger
 * sales, and a product list to some items. One discount per sale: the best of
 * the automatic ones and the one staff picked.
 *
 * Pure: the till uses it to preview, the server to price the sale for real.
 */
export interface PosDiscount {
  id: string;
  /** Shown at the till, on the receipt and on the order */
  name: string;
  type: "percentage" | "fixed";
  /** Percent off (0–100), or dollars off */
  value: number;
  applies: "auto" | "pick";
  isActive: boolean;
  /** ISO times; null = no limit */
  startsAt: string | null;
  endsAt: string | null;
  /** On the whole sale's items, before the discount */
  minSpendCents: number | null;
  /** Empty = every product */
  productSlugs: string[];
}

export interface DiscountLine {
  slug: string;
  unitPriceCents: number;
  quantity: number;
}

export interface AppliedDiscount {
  id: string;
  name: string;
  amountCents: number;
}

export function isUsable(discount: PosDiscount, now: Date) {
  if (!discount.isActive) return false;
  if (discount.startsAt && new Date(discount.startsAt) > now) return false;
  if (discount.endsAt && new Date(discount.endsAt) <= now) return false;

  return true;
}

/** Cents off this sale's items; 0 if the discount doesn't apply. */
export function discountAmount(discount: PosDiscount, lines: DiscountLine[], now: Date): number {
  if (!isUsable(discount, now) || !(discount.value > 0)) return 0;

  const lineTotal = (line: DiscountLine) => line.unitPriceCents * line.quantity;
  const subtotal = lines.reduce((sum, line) => sum + lineTotal(line), 0);

  if (discount.minSpendCents && subtotal < discount.minSpendCents) return 0;

  const eligible = lines
    .filter((line) => discount.productSlugs.length === 0 || discount.productSlugs.includes(line.slug))
    .reduce((sum, line) => sum + lineTotal(line), 0);

  if (eligible === 0) return 0;

  const amount =
    discount.type === "percentage"
      ? Math.round((eligible * Math.min(discount.value, 100)) / 100)
      : Math.round(discount.value * 100);

  return Math.min(amount, eligible);
}

/**
 * The discount this sale gets: the best automatic one, or the one staff
 * picked if it's worth more. Throws if the picked one doesn't apply, so staff
 * aren't told about a discount the customer isn't getting.
 */
export function chooseDiscount(
  discounts: PosDiscount[],
  lines: DiscountLine[],
  now: Date,
  pickedId?: string | null,
): AppliedDiscount | null {
  const candidates: AppliedDiscount[] = [];

  for (const discount of discounts) {
    if (discount.applies !== "auto") continue;
    const amountCents = discountAmount(discount, lines, now);

    if (amountCents > 0) candidates.push({ id: discount.id, name: discount.name, amountCents });
  }

  if (pickedId) {
    const picked = discounts.find((discount) => discount.id === pickedId);
    const amountCents = picked ? discountAmount(picked, lines, now) : 0;

    if (!picked || amountCents === 0) throw new DiscountNotApplicable();
    candidates.push({ id: picked.id, name: picked.name, amountCents });
  }

  // Ties go to the automatic one (listed first)
  return candidates.reduce<AppliedDiscount | null>((best, c) => (!best || c.amountCents > best.amountCents ? c : best), null);
}

export class DiscountNotApplicable extends Error {
  constructor() {
    super("That discount doesn't apply to this sale");
  }
}

export type DiscountInput = Omit<PosDiscount, "id">;

/** Checks a discount the owner is saving. Throws an Error whose message is shown to them. */
export function parseDiscountInput(raw: unknown): DiscountInput {
  const input = (raw ?? {}) as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";

  if (!name || name.length > 60) throw new Error("Give the discount a name (up to 60 characters)");
  if (input.type !== "percentage" && input.type !== "fixed") throw new Error("Choose a percentage or a fixed amount");

  const value = Number(input.value);

  if (!Number.isFinite(value) || value <= 0) throw new Error("The discount must be more than 0");
  if (input.type === "percentage" && value > 100) throw new Error("A percentage can't be more than 100%");
  if (input.type === "fixed" && (value > 100_000 || Math.round(value * 100) !== value * 100)) {
    throw new Error("Enter the amount in dollars and cents");
  }
  if (input.applies !== "auto" && input.applies !== "pick") {
    throw new Error("Choose whether it applies automatically or is picked at the till");
  }

  const date = (field: unknown) => {
    if (field === null || field === undefined || field === "") return null;
    const parsed = new Date(String(field));

    if (Number.isNaN(parsed.getTime())) throw new Error("Check the start and end dates");

    return parsed.toISOString();
  };
  const startsAt = date(input.startsAt);
  const endsAt = date(input.endsAt);

  if (startsAt && endsAt && endsAt <= startsAt) throw new Error("The discount must end after it starts");

  const minSpend = input.minSpendCents;
  let minSpendCents: number | null = null;

  if (minSpend !== null && minSpend !== undefined && minSpend !== "") {
    minSpendCents = Number(minSpend);
    if (!Number.isInteger(minSpendCents) || minSpendCents < 0) throw new Error("The minimum spend must be $0 or more");
  }

  if (!Array.isArray(input.productSlugs) || input.productSlugs.some((slug) => typeof slug !== "string" || !slug)) {
    throw new Error("Choose the products it's for, or none for every product");
  }

  return {
    name,
    type: input.type,
    value,
    applies: input.applies,
    isActive: input.isActive !== false,
    startsAt,
    endsAt,
    minSpendCents: minSpendCents || null,
    productSlugs: [...new Set(input.productSlugs as string[])],
  };
}
