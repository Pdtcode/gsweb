import { describe, expect, it } from "vitest";

import { createSessionToken, findPersonByPin, pinMatches, verifySessionToken, type PosPeople } from "@/lib/pos/session";

const secret = "test-secret";
const now = new Date("2026-12-11T12:00:00Z");
const later = (hours: number) => new Date(now.getTime() + hours * 3600_000);

const people = (over: Partial<PosPeople> = {}): PosPeople => ({
  ownerPin: "482913",
  ownerName: "Peter",
  staff: [
    { key: "a1", name: "Jamie", pin: "1111", active: true },
    { key: "b2", name: "Sam", pin: "2222", active: true },
  ],
  ...over,
});

describe("POS PIN", () => {
  it("accepts the right PIN and refuses a wrong or missing one", () => {
    expect(pinMatches("482913", "482913")).toBe(true);
    expect(pinMatches("482914", "482913")).toBe(false);
    expect(pinMatches("", "482913")).toBe(false);
    expect(pinMatches(undefined, "482913")).toBe(false);
    expect(pinMatches(482913, "482913")).toBe(false);
  });
});

describe("who a PIN belongs to", () => {
  it("knows the owner and each staff member by their own PIN", () => {
    expect(findPersonByPin("482913", people())).toEqual({ key: "owner", name: "Peter", role: "owner" });
    expect(findPersonByPin("2222", people())).toEqual({ key: "staff-b2", name: "Sam", role: "staff" });
    expect(findPersonByPin("9999", people())).toBeNull();
  });

  it("refuses a staff member who is switched off", () => {
    const off = people({ staff: [{ key: "a1", name: "Jamie", pin: "1111", active: false }] });

    expect(findPersonByPin("1111", off)).toBeNull();
  });

  it("lets nobody in with a PIN two people share", () => {
    const clash = people({ staff: [{ key: "a1", name: "Jamie", pin: "482913", active: true }] });

    expect(findPersonByPin("482913", clash)).toBe("shared_pin");
  });
});

describe("POS session", () => {
  const sam = { key: "staff-b2", name: "Sam", role: "staff" as const };
  const owner = { key: "owner", name: "Peter", role: "owner" as const };

  it("says who is signed in until it expires", () => {
    const token = createSessionToken(sam, people(), secret, later(12));

    expect(verifySessionToken(token, people(), secret, now)).toEqual(sam);
    expect(verifySessionToken(token, people(), secret, later(13))).toBeNull();
  });

  it("follows the Studio's current name and role", () => {
    const token = createSessionToken(owner, people(), secret, later(12));

    expect(verifySessionToken(token, people({ ownerName: "P" }), secret, now)).toEqual({ ...owner, name: "P" });
  });

  it("signs a staff member out when their PIN changes or they're switched off, and nobody else", () => {
    const samToken = createSessionToken(sam, people(), secret, later(12));
    const jamieToken = createSessionToken({ key: "staff-a1", name: "Jamie", role: "staff" }, people(), secret, later(12));
    const newPin = people({ staff: [people().staff[0], { key: "b2", name: "Sam", pin: "3333", active: true }] });
    const off = people({ staff: [people().staff[0], { key: "b2", name: "Sam", pin: "2222", active: false }] });
    const removed = people({ staff: [people().staff[0]] });

    expect(verifySessionToken(samToken, newPin, secret, now)).toBeNull();
    expect(verifySessionToken(samToken, off, secret, now)).toBeNull();
    expect(verifySessionToken(samToken, removed, secret, now)).toBeNull();
    expect(verifySessionToken(jamieToken, newPin, secret, now)).not.toBeNull();
  });

  it("signs everyone out when the owner PIN changes", () => {
    const changed = people({ ownerPin: "000000" });

    expect(verifySessionToken(createSessionToken(sam, people(), secret, later(12)), changed, secret, now)).toBeNull();
    expect(verifySessionToken(createSessionToken(owner, people(), secret, later(12)), changed, secret, now)).toBeNull();
  });

  it("refuses a tampered or missing token, including one switched to another person", () => {
    const token = createSessionToken(sam, people(), secret, later(12));
    const [exp, , sig] = token.split(".");

    expect(verifySessionToken(`${later(1000).getTime()}.staff-b2.${sig}`, people(), secret, now)).toBeNull();
    expect(verifySessionToken(`${exp}.owner.${sig}`, people(), secret, now)).toBeNull();
    expect(verifySessionToken(undefined, people(), secret, now)).toBeNull();
    expect(verifySessionToken("garbage", people(), secret, now)).toBeNull();
  });

  it("never puts a PIN in the token", () => {
    const token = createSessionToken(sam, people(), secret, later(12));

    expect(token).not.toContain("2222");
    expect(token).not.toContain("482913");
  });
});
