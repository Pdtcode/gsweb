import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { listPosSales, listPosSellers, type PosPaymentMethod, type PosSaleStatusFilter } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

/**
 * POS payment history, newest first. ?limit= (default 50, max 200),
 * ?soldBy= one person's sales, ?status=paid|unpaid|cancelled|refunded|all,
 * ?method=reader|qr|stripe_app, ?since=<ISO date>. Also returns everyone who has made a sale.
 */
export async function GET(request: Request) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const params = new URL(request.url).searchParams;
    const limit = Number(params.get("limit")) || 50;
    const [sales, sellers] = await Promise.all([
      listPosSales(prismaWrite, {
        limit,
        soldBy: params.get("soldBy"),
        status: params.get("status") as PosSaleStatusFilter | null,
        paymentMethod: params.get("method") as PosPaymentMethod | null,
        since: params.get("since") ? new Date(params.get("since")!) : null,
      }),
      listPosSellers(prismaWrite),
    ]);

    return NextResponse.json({ sales, sellers });
  } catch (error) {
    return posErrorResponse(error);
  }
}
