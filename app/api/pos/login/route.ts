import { NextResponse } from "next/server";

import { posSessionSecret } from "@/lib/pos/http";
import { POS_SESSION_COOKIE, POS_SESSION_HOURS, createSessionToken, findPersonByPin } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";
import { getRealIP, rateLimiter } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// 5 wrong tries per 5 minutes per IP. The limiter is in memory, so it's per
// server instance: a speed bump, not a lock.
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60_000;

export async function POST(request: Request) {
  const ip = getRealIP(request);

  if (rateLimiter.isRateLimited(`pos-login:${ip}`, MAX_ATTEMPTS, WINDOW_MS).limited) {
    return NextResponse.json({ error: "Too many tries. Wait a few minutes.", code: "rate_limited" }, { status: 429 });
  }

  const settings = await getPosSettings();
  const secret = posSessionSecret();

  if (!settings.enabled || !secret) {
    return NextResponse.json({ error: "The POS is switched off in the Studio", code: "pos_disabled" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);

  const person = findPersonByPin(body?.pin, settings.people);

  if (person === "shared_pin") {
    return NextResponse.json(
      { error: "Two people have this PIN. Give one of them a new PIN in the Studio.", code: "shared_pin" },
      { status: 409 },
    );
  }

  if (!person) {
    return NextResponse.json({ error: "Wrong PIN", code: "wrong_pin" }, { status: 401 });
  }

  const expiresAt = new Date(Date.now() + POS_SESSION_HOURS * 3600_000);
  const response = NextResponse.json({ ok: true, person });

  response.cookies.set(POS_SESSION_COOKIE, createSessionToken(person, settings.people, secret, expiresAt), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });

  return response;
}
