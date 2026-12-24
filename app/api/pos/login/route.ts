import { NextResponse } from "next/server";

import { prismaWrite } from "@/lib/prismaClient";
import { posSessionSecret } from "@/lib/pos/http";
import { posLog, posLogError } from "@/lib/pos/log";
import { clearLoginFailures, loginLockedFor, recordLoginFailure } from "@/lib/pos/login-guard";
import { POS_SESSION_COOKIE, POS_SESSION_HOURS, createSessionToken, findPersonByPin } from "@/lib/pos/session";
import { getPosSettings } from "@/lib/pos/settings";
import { getRealIP, rateLimiter } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// A first speed bump: 5 tries per 5 minutes per IP, in this server's memory.
// The real limit is the database lockout (lib/pos/login-guard.ts), shared by all servers.
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60_000;

export async function POST(request: Request) {
  const ip = getRealIP(request);

  if (rateLimiter.isRateLimited(`pos-login:${ip}`, MAX_ATTEMPTS, WINDOW_MS).limited) {
    return NextResponse.json({ error: "Too many tries. Wait a few minutes.", code: "rate_limited" }, { status: 429 });
  }

  const lockedFor = await loginLockedFor(prismaWrite, ip, new Date()).catch((error) => {
    posLogError("login.guard-failed", {}, error);
    return 0;
  });

  if (lockedFor > 0) {
    const minutes = Math.ceil(lockedFor / 60);

    return NextResponse.json(
      {
        error: `Too many wrong PINs. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
        code: "locked",
      },
      { status: 429, headers: { "Retry-After": String(lockedFor) } },
    );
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
    await recordLoginFailure(prismaWrite, ip, new Date()).catch((error) => posLogError("login.guard-failed", {}, error));
    posLog("login.wrong-pin", { ip });

    return NextResponse.json({ error: "Wrong PIN", code: "wrong_pin" }, { status: 401 });
  }

  await clearLoginFailures(prismaWrite, ip).catch(() => {});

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
