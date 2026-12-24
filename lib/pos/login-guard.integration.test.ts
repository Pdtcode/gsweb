import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { createTestDb, resetDb } from "@/test/db";
import { clearLoginFailures, LOGIN_LIMITS, loginLockedFor, recordLoginFailure } from "@/lib/pos/login-guard";

const db = createTestDb();
let clock = new Date("2026-12-24T18:00:00Z");
const later = (ms: number) => {
  clock = new Date(clock.getTime() + ms);
};

beforeEach(async () => {
  clock = new Date("2026-12-24T18:00:00Z");
  await resetDb(db);
  await db.posLoginGuard.deleteMany();
});

afterAll(async () => {
  await db.$disconnect();
});

const failTimes = async (ip: string, n: number) => {
  for (let i = 0; i < n; i++) await recordLoginFailure(db, ip, clock);
};

describe("POS sign-in lockout, shared by every server through the database", () => {
  it("lets a few wrong PINs through, then locks that address for a while", async () => {
    const { max, lockMs } = LOGIN_LIMITS.perAddress;

    await failTimes("1.1.1.1", max - 1);
    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBe(0);

    await failTimes("1.1.1.1", 1);
    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBe(Math.ceil(lockMs / 1000));

    // Other addresses (another phone at the table) still get in
    expect(await loginLockedFor(db, "2.2.2.2", clock)).toBe(0);

    later(lockMs + 1000);
    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBe(0);
  });

  it("forgets old misses once the counting window has passed", async () => {
    const { max, windowMs } = LOGIN_LIMITS.perAddress;

    await failTimes("1.1.1.1", max - 1);
    later(windowMs + 1000);
    await failTimes("1.1.1.1", max - 1);

    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBe(0);
  });

  it("a correct PIN clears that address's misses", async () => {
    await failTimes("1.1.1.1", LOGIN_LIMITS.perAddress.max - 1);
    await clearLoginFailures(db, "1.1.1.1");
    await failTimes("1.1.1.1", LOGIN_LIMITS.perAddress.max - 1);

    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBe(0);
  });

  it("locks every address when misses pour in from many, so switching addresses doesn't help", async () => {
    const { max } = LOGIN_LIMITS.everyone;

    for (let i = 0; i < max; i++) await recordLoginFailure(db, `10.0.${Math.floor(i / 250)}.${i % 250}`, clock);

    expect(await loginLockedFor(db, "9.9.9.9", clock)).toBeGreaterThan(0);
  });

  it("counts misses that happen at the same moment on different servers exactly", async () => {
    await Promise.all(Array.from({ length: 4 }, () => recordLoginFailure(db, "1.1.1.1", clock)));
    await recordLoginFailure(db, "1.1.1.1", clock);

    expect(await loginLockedFor(db, "1.1.1.1", clock)).toBeGreaterThan(0);
  });
});
