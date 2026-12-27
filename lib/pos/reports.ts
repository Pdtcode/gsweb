import type { PrismaClient } from "@/lib/generated/prisma";
import { toCents } from "@/lib/pos/pricing";
import { PosSaleError } from "@/lib/pos/sales";
import type { PosPeople } from "@/lib/pos/session";

/**
 * The owner's sales and staff report for a period: totals, each person's
 * sales (everyone on the staff list, plus anyone since removed who sold in the
 * period) and how customers paid. Paid sales count; unpaid and cancelled ones
 * don't; refunded ones are counted separately and left out of the takings.
 */
const MAX_DAYS = 366;

export interface PersonReport {
  name: string;
  role: "owner" | "admin" | "staff" | "former";
  canSignIn: boolean;
  sales: number;
  items: number;
  takenCents: number;
  refunds: number;
  lastSaleAt: Date | null;
}

export async function posReport(db: PrismaClient, { from, to, people }: { from: Date; to: Date; people: PosPeople }) {
  if (!(from instanceof Date) || !(to instanceof Date) || Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
    throw new PosSaleError("bad_request", "Choose a period");
  }
  if (to <= from || to.getTime() - from.getTime() > MAX_DAYS * 86_400_000) {
    throw new PosSaleError("bad_request", "Choose a period of up to a year");
  }

  const orders = await db.order.findMany({
    where: {
      channel: "pos",
      createdAt: { gte: from, lt: to },
      OR: [{ status: { notIn: ["PENDING", "CANCELLED"] } }, { refundedAt: { not: null } }],
    },
    select: {
      total: true,
      platformFeeAmount: true,
      campaignDiscount: true,
      paymentMethod: true,
      posSoldBy: true,
      refundedAt: true,
      createdAt: true,
      OrderItem: { select: { quantity: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  const blank = (name: string, role: PersonReport["role"], canSignIn: boolean): PersonReport => ({
    name,
    role,
    canSignIn,
    sales: 0,
    items: 0,
    takenCents: 0,
    refunds: 0,
    lastSaleAt: null,
  });
  const byPerson = new Map<string, PersonReport>();

  byPerson.set(people.ownerName, blank(people.ownerName, "owner", true));
  for (const member of people.staff) {
    if (!byPerson.has(member.name)) {
      byPerson.set(member.name, blank(member.name, member.role === "admin" ? "admin" : "staff", member.active));
    }
  }

  const totals = {
    sales: 0,
    items: 0,
    takenCents: 0,
    feesCents: 0,
    clientShareCents: 0,
    discountCents: 0,
    refunds: 0,
    refundedCents: 0,
  };
  const byMethod = new Map<string, { method: string; sales: number; takenCents: number }>();

  for (const order of orders) {
    const name = order.posSoldBy ?? "Unknown";
    const person = byPerson.get(name) ?? byPerson.set(name, blank(name, "former", false)).get(name)!;
    const totalCents = toCents(Number(order.total));

    if (order.refundedAt) {
      totals.refunds += 1;
      totals.refundedCents += totalCents;
      person.refunds += 1;
      continue;
    }

    const items = order.OrderItem.reduce((sum, item) => sum + item.quantity, 0);
    const feeCents = toCents(Number(order.platformFeeAmount ?? 0));
    const method = order.paymentMethod ?? "other";
    const methodRow = byMethod.get(method) ?? byMethod.set(method, { method, sales: 0, takenCents: 0 }).get(method)!;

    totals.sales += 1;
    totals.items += items;
    totals.takenCents += totalCents;
    totals.feesCents += feeCents;
    totals.clientShareCents += totalCents - feeCents;
    totals.discountCents += toCents(Number(order.campaignDiscount ?? 0));
    person.sales += 1;
    person.items += items;
    person.takenCents += totalCents;
    person.lastSaleAt = order.createdAt;
    methodRow.sales += 1;
    methodRow.takenCents += totalCents;
  }

  return {
    from,
    to,
    totals,
    people: [...byPerson.values()],
    byMethod: [...byMethod.values()].sort((a, b) => b.sales - a.sales),
  };
}
