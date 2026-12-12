import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { cancelSale } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

/** Cancels an unpaid sale and releases its stock holds. */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    await cancelSale({ db: prismaWrite }, (await params).id);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return posErrorResponse(error);
  }
}
