import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse } from "@/lib/pos/http";
import { passkeyContext, setSessionCookie } from "@/lib/pos/passkey-http";
import { finishRegistration } from "@/lib/pos/passkeys";

export const dynamic = "force-dynamic";

/** Step 2: save the new passkey (the invite is used up) and sign this phone in. */
export async function POST(request: Request) {
  const ctx = await passkeyContext(request);

  if (ctx.denied) return ctx.denied;

  const body = await request.json().catch(() => null);

  try {
    const { person, passkeyId } = await finishRegistration(
      { db: prismaWrite },
      {
        token: body?.token,
        response: body?.response,
        deviceLabel: typeof body?.deviceLabel === "string" ? body.deviceLabel : null,
        rp: ctx.rp,
        people: ctx.settings.people,
      },
    );
    const response = NextResponse.json({ ok: true, person });

    setSessionCookie(response, person, passkeyId, ctx.secret);

    return response;
  } catch (error) {
    return posErrorResponse(error);
  }
}
