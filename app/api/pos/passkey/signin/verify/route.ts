import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse } from "@/lib/pos/http";
import { posLog } from "@/lib/pos/log";
import { passkeyContext, setSessionCookie } from "@/lib/pos/passkey-http";
import { finishSignIn } from "@/lib/pos/passkeys";
import { POS_CHALLENGE_COOKIE, readChallengeCookie } from "@/lib/pos/session";
import { getRealIP } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/** Step 2: the phone's signed answer. Signs in whoever's passkey it is. */
export async function POST(request: Request) {
  const ctx = await passkeyContext(request);

  if (ctx.denied) return ctx.denied;

  const challenge = readChallengeCookie((await cookies()).get(POS_CHALLENGE_COOKIE)?.value, ctx.secret, new Date());

  if (!challenge) {
    return NextResponse.json({ error: "That took too long. Try again.", code: "challenge_expired" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);

  try {
    const { person, passkeyId } = await finishSignIn(
      { db: prismaWrite },
      { response: body?.response, expectedChallenge: challenge, rp: ctx.rp, people: ctx.settings.people },
    );
    const response = NextResponse.json({ ok: true, person });

    // One challenge, one sign-in
    response.cookies.delete({ name: POS_CHALLENGE_COOKIE, path: "/api/pos/passkey" });
    setSessionCookie(response, person, passkeyId, ctx.secret);
    posLog("login.passkey", { person: person.name });

    return response;
  } catch (error) {
    posLog("login.passkey-refused", { ip: getRealIP(request) });

    return posErrorResponse(error);
  }
}
