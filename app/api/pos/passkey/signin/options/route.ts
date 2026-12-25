import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posErrorResponse } from "@/lib/pos/http";
import { passkeyContext } from "@/lib/pos/passkey-http";
import { startSignIn } from "@/lib/pos/passkeys";
import { POS_CHALLENGE_COOKIE, POS_CHALLENGE_MINUTES, signChallengeCookie } from "@/lib/pos/session";
import { getRealIP, rateLimiter } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/** Step 1 of "Sign in with passkey": a fresh challenge, kept in a signed cookie for step 2. */
export async function POST(request: Request) {
  if (rateLimiter.isRateLimited(`pos-passkey:${getRealIP(request)}`, 30, 5 * 60_000).limited) {
    return NextResponse.json({ error: "Too many tries. Wait a few minutes.", code: "rate_limited" }, { status: 429 });
  }

  const ctx = await passkeyContext(request);

  if (ctx.denied) return ctx.denied;

  try {
    const options = await startSignIn({ db: prismaWrite }, { rp: ctx.rp });
    const expiresAt = new Date(Date.now() + POS_CHALLENGE_MINUTES * 60_000);
    const response = NextResponse.json({ options });

    response.cookies.set(POS_CHALLENGE_COOKIE, signChallengeCookie(options.challenge, ctx.secret, expiresAt), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/pos/passkey",
      expires: expiresAt,
    });

    return response;
  } catch (error) {
    return posErrorResponse(error);
  }
}
