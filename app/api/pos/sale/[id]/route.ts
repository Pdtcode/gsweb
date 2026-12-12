import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse, requirePosSession } from "@/lib/pos/http";
import { getSale } from "@/lib/pos/sales";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requirePosSession();

  if (denied) return denied;

  try {
    return NextResponse.json(await getSale(prismaWrite, (await params).id));
  } catch (error) {
    return posErrorResponse(error);
  }
}
