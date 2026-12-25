import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse } from "@/lib/pos/http";
import { passkeyContext } from "@/lib/pos/passkey-http";
import { startRegistration } from "@/lib/pos/passkeys";

export const dynamic = "force-dynamic";

/** Setting up a passkey from an invite, step 1: what the phone should create. */
export async function POST(request: Request) {
  const ctx = await passkeyContext(request);

  if (ctx.denied) return ctx.denied;

  const body = await request.json().catch(() => null);

  try {
    const options = await startRegistration({ db: prismaWrite }, { token: body?.token, rp: ctx.rp, people: ctx.settings.people });

    return NextResponse.json({ options });
  } catch (error) {
    return posErrorResponse(error);
  }
}
