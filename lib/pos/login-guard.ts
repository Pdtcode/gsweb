import type { PrismaClient } from "@/lib/generated/prisma";

/**
 * Wrong POS PINs, counted in the database (PosLoginGuard) so the limit holds on
 * every Netlify server, unlike an in-memory counter. Two counters:
 *
 *   perAddress  one phone or network guessing: 5 misses in 15 minutes locks
 *               that address for 15 minutes
 *   everyone    misses from many addresses at once (someone switching
 *               addresses): 50 in an hour locks every address for 15 minutes
 *
 * The "everyone" lock also stops staff signing in for those 15 minutes, which
 * is the price of making guessing impractical. A correct PIN clears its own
 * address's count. Phones already signed in stay signed in.
 */
export const LOGIN_LIMITS = {
  perAddress: { max: 5, windowMs: 15 * 60_000, lockMs: 15 * 60_000 },
  everyone: { max: 50, windowMs: 60 * 60_000, lockMs: 15 * 60_000 },
} as const;

type Db = Pick<PrismaClient, "posLoginGuard" | "$executeRaw">;

const addressKey = (ip: string) => `address:${ip || "unknown"}`;
const EVERYONE = "everyone";

/** Seconds until this address may try a PIN again; 0 if it may now. */
export async function loginLockedFor(db: Db, ip: string, now: Date): Promise<number> {
  const rows = await db.posLoginGuard.findMany({ where: { key: { in: [addressKey(ip), EVERYONE] } } });
  const until = Math.max(0, ...rows.map((row) => row.lockedUntil?.getTime() ?? 0));

  return until > now.getTime() ? Math.ceil((until - now.getTime()) / 1000) : 0;
}

/** Counts one wrong PIN for this address and for everyone, locking when a limit is reached. */
export async function recordLoginFailure(db: Db, ip: string, now: Date) {
  await Promise.all([
    countFailure(db, addressKey(ip), LOGIN_LIMITS.perAddress, now),
    countFailure(db, EVERYONE, LOGIN_LIMITS.everyone, now),
  ]);
}

export async function clearLoginFailures(db: Db, ip: string) {
  await db.posLoginGuard.deleteMany({ where: { key: addressKey(ip) } });
}

// One statement, so misses arriving together on different servers are all counted
async function countFailure(
  db: Db,
  key: string,
  { max, windowMs, lockMs }: { max: number; windowMs: number; lockMs: number },
  now: Date,
) {
  // Prisma keeps DateTime as UTC in a column without a time zone: send UTC text, cast to match
  const at = now.toISOString();
  const windowOpen = new Date(now.getTime() - windowMs).toISOString();
  const lockUntil = new Date(now.getTime() + lockMs).toISOString();

  await db.$executeRaw`
    INSERT INTO "PosLoginGuard" ("key", "failures", "windowStart", "lockedUntil")
    VALUES (${key}, 1, ${at}::timestamp(3), ${max <= 1 ? lockUntil : null}::timestamp(3))
    ON CONFLICT ("key") DO UPDATE SET
      "failures" = CASE WHEN "PosLoginGuard"."windowStart" < ${windowOpen}::timestamp(3) THEN 1 ELSE "PosLoginGuard"."failures" + 1 END,
      "windowStart" = CASE WHEN "PosLoginGuard"."windowStart" < ${windowOpen}::timestamp(3) THEN ${at}::timestamp(3) ELSE "PosLoginGuard"."windowStart" END,
      "lockedUntil" = CASE
        WHEN (CASE WHEN "PosLoginGuard"."windowStart" < ${windowOpen}::timestamp(3) THEN 1 ELSE "PosLoginGuard"."failures" + 1 END) >= ${max}::int
          THEN ${lockUntil}::timestamp(3)
        ELSE "PosLoginGuard"."lockedUntil"
      END`;
}
