import { describe, expect, it } from "vitest";

import {
  canManage,
  canManageDevicesOf,
  roleOfKey,
  createSessionToken,
  personByKey,
  readChallengeCookie,
  signChallengeCookie,
  verifySessionToken,
  type PosPeople,
  type PosPerson,
} from "@/lib/pos/session";

const secret = "test-secret";
const now = new Date("2026-12-11T12:00:00Z");
const later = (hours: number) => new Date(now.getTime() + hours * 3600_000);

const people = (over: Partial<PosPeople> = {}): PosPeople => ({
  ownerName: "Peter",
  staff: [
    { key: "a1", name: "Jamie", active: true },
    { key: "b2", name: "Sam", active: true },
  ],
  ...over,
});

const owner = { key: "owner", name: "Peter", role: "owner" as const };
const jamie = { key: "staff-a1", name: "Jamie", role: "staff" as const };

describe("who can sign in", () => {
  it("knows the owner and each staff member who is switched on", () => {
    expect(personByKey("owner", people())).toEqual(owner);
    expect(personByKey("staff-a1", people())).toEqual(jamie);
    expect(personByKey("staff-a1", people({ staff: [{ key: "a1", name: "Jamie", active: false }] }))).toBeNull();
    expect(personByKey("staff-zz", people())).toBeNull();
    expect(personByKey("", people())).toBeNull();
  });
});

describe("admins", () => {
  it("sign in under their own name with the admin role, and can do what the owner can", () => {
    const withAdmin = people({ staff: [{ key: "c3", name: "Peter T", active: true, role: "admin" }] });

    expect(personByKey("staff-c3", withAdmin)).toEqual({ key: "staff-c3", name: "Peter T", role: "admin" });
    expect(canManage("owner")).toBe(true);
    expect(canManage("admin")).toBe(true);
    expect(canManage("staff")).toBe(false);
  });

  it("anyone without a role is staff", () => {
    expect(personByKey("staff-a1", people())?.role).toBe("staff");
  });
});

describe("POS session", () => {
  const token = (who: PosPerson = jamie, passkeyId = "pk_1", expires = later(12)) => createSessionToken(who, passkeyId, secret, expires);

  it("says who is signed in, and with which passkey, until it expires", () => {
    expect(verifySessionToken(token(), people(), secret, now)).toEqual({ person: jamie, passkeyId: "pk_1" });
    expect(verifySessionToken(token(), people(), secret, later(13))).toBeNull();
  });

  it("follows the Studio's current name and role", () => {
    const renamed = people({ staff: [{ key: "a1", name: "Jamie R", active: true }] });

    expect(verifySessionToken(token(), renamed, secret, now)?.person.name).toBe("Jamie R");
  });

  it("signs a staff member out when they're switched off or removed in the Studio, and nobody else", () => {
    const off = people({ staff: [{ key: "a1", name: "Jamie", active: false }, { key: "b2", name: "Sam", active: true }] });

    expect(verifySessionToken(token(), off, secret, now)).toBeNull();
    expect(verifySessionToken(token(owner, "pk_owner"), off, secret, now)?.person).toEqual(owner);
  });

  it("refuses a tampered or missing token, including one switched to another person or passkey", () => {
    const good = token();
    const [exp, key, passkey, sig] = good.split(".");

    expect(verifySessionToken(undefined, people(), secret, now)).toBeNull();
    expect(verifySessionToken("nonsense", people(), secret, now)).toBeNull();
    expect(verifySessionToken([exp, "owner", passkey, sig].join("."), people(), secret, now)).toBeNull();
    expect(verifySessionToken([exp, key, "pk_other", sig].join("."), people(), secret, now)).toBeNull();
    expect(verifySessionToken([String(Number(exp) + 1), key, passkey, sig].join("."), people(), secret, now)).toBeNull();
    expect(verifySessionToken(good, people(), "other-secret", now)).toBeNull();
  });
});

describe("the sign-in challenge cookie", () => {
  it("gives back the challenge it was given, until it expires", () => {
    const cookie = signChallengeCookie("chal-123", secret, later(0.05));

    expect(readChallengeCookie(cookie, secret, now)).toBe("chal-123");
    expect(readChallengeCookie(cookie, secret, later(1))).toBeNull();
  });

  it("refuses a challenge that was changed or signed with another key", () => {
    const cookie = signChallengeCookie("chal-123", secret, later(0.05));
    const [exp, , sig] = cookie.split(".");

    expect(readChallengeCookie([exp, "chal-999", sig].join("."), secret, now)).toBeNull();
    expect(readChallengeCookie(cookie, "other-secret", now)).toBeNull();
    expect(readChallengeCookie(undefined, secret, now)).toBeNull();
  });
});

describe("whose phones someone may invite or remove in the POS", () => {
  const team = people({
    staff: [
      { key: "a1", name: "Jamie", active: true },
      { key: "c3", name: "Pat", active: true, role: "manager" },
      { key: "d4", name: "Lee", active: false, role: "manager" },
      { key: "e5", name: "Ana", active: true, role: "admin" },
    ],
  });
  const pat = { key: "staff-c3", name: "Pat", role: "manager" as const };
  const ana = { key: "staff-e5", name: "Ana", role: "admin" as const };

  it("knows each key's role, switched off or not", () => {
    expect(roleOfKey("owner", team)).toBe("owner");
    expect(roleOfKey("staff-a1", team)).toBe("staff");
    expect(roleOfKey("staff-c3", team)).toBe("manager");
    expect(roleOfKey("staff-d4", team)).toBe("manager");
    expect(roleOfKey("staff-e5", team)).toBe("admin");
    expect(roleOfKey("staff-gone", team)).toBe("staff");
  });

  it("the owner and admins manage everyone's", () => {
    for (const who of [owner, ana]) {
      for (const key of ["owner", "staff-a1", "staff-c3", "staff-d4", "staff-e5"]) expect(canManageDevicesOf(who, key, team)).toBe(true);
    }
  });

  it("a manager manages staff and their own phones, never the owner's, an admin's or another manager's", () => {
    expect(canManageDevicesOf(pat, "staff-a1", team)).toBe(true);
    expect(canManageDevicesOf(pat, "staff-c3", team)).toBe(true);
    expect(canManageDevicesOf(pat, "staff-gone", team)).toBe(true);
    expect(canManageDevicesOf(pat, "owner", team)).toBe(false);
    expect(canManageDevicesOf(pat, "staff-d4", team)).toBe(false);
    expect(canManageDevicesOf(pat, "staff-e5", team)).toBe(false);
  });

  it("staff manage nobody's", () => {
    expect(canManageDevicesOf(jamie, "staff-a1", team)).toBe(false);
  });
});

describe("managers", () => {
  it("sign in as managers and can refund and use Admin", () => {
    const withManager = people({ staff: [{ key: "c3", name: "Pat", active: true, role: "manager" }] });

    expect(personByKey("staff-c3", withManager)).toEqual({ key: "staff-c3", name: "Pat", role: "manager" });
    expect(canManage("manager")).toBe(true);
  });
});
