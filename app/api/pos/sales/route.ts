import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { listPosSales } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

/** POS payment history, newest first. ?limit= (default 50, max 200). */
export async function GET(request: Request) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    const limit = Number(new URL(request.url).searchParams.get("limit")) || 50;

    return NextResponse.json({ sales: await listPosSales(prismaWrite, { limit }) });
  } catch (error) {
    return posErrorResponse(error);
  }
}
