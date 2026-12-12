import { NextResponse } from "next/server";

import { posSessionSecret } from "@/lib/pos/http";
import { POS_SESSION_COOKIE, POS_SESSION_HOURS, createSessionToken, pinFingerprint, pinMatches } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";
import { getRealIP, rateLimiter } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// 5 wrong tries per 5 minutes per IP. The limiter is in memory, so it's per
// server instance: a speed bump, not a lock. Per-staff PINs with a lockout
// stored in Neon are planned (docs/pos-plan.md, P2).
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60_000;

export async function POST(request: Request) {
  const ip = getRealIP(request);

  if (rateLimiter.isRateLimited(`pos-login:${ip}`, MAX_ATTEMPTS, WINDOW_MS).limited) {
    return NextResponse.json({ error: "Too many tries. Wait a few minutes.", code: "rate_limited" }, { status: 429 });
  }

  const settings = await getPosSettings();
  const secret = posSessionSecret();

  if (!settings.enabled || !settings.pin || !secret) {
    return NextResponse.json({ error: "The POS is switched off in the Studio", code: "pos_disabled" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);

  if (!pinMatches(body?.pin, settings.pin)) {
    return NextResponse.json({ error: "Wrong PIN", code: "wrong_pin" }, { status: 401 });
  }

  const expiresAt = new Date(Date.now() + POS_SESSION_HOURS * 3600_000);
  const response = NextResponse.json({ ok: true });

  response.cookies.set(POS_SESSION_COOKIE, createSessionToken(pinFingerprint(settings.pin, secret), secret, expiresAt), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });

  return response;
}
