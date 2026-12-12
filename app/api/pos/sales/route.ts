import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { listPosSales, listPosSellers } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

/**
 * POS payment history, newest first. ?limit= (default 50, max 200),
 * ?soldBy= one person's sales. Also returns everyone who has made a sale.
 */
export async function GET(request: Request) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const params = new URL(request.url).searchParams;
    const limit = Number(params.get("limit")) || 50;
    const [sales, sellers] = await Promise.all([
      listPosSales(prismaWrite, { limit, soldBy: params.get("soldBy") }),
      listPosSellers(prismaWrite),
    ]);

    return NextResponse.json({ sales, sellers });
  } catch (error) {
    return posErrorResponse(error);
  }
}
