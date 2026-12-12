import { describe, expect, it } from "vitest";

import { createSessionToken, pinFingerprint, pinMatches, verifySessionToken } from "@/lib/pos/session";

const secret = "test-secret";
const now = new Date("2026-12-11T12:00:00Z");
const later = (hours: number) => new Date(now.getTime() + hours * 3600_000);

describe("POS PIN", () => {
  it("accepts the right PIN and refuses a wrong or missing one", () => {
    expect(pinMatches("482913", "482913")).toBe(true);
    expect(pinMatches("482914", "482913")).toBe(false);
    expect(pinMatches("", "482913")).toBe(false);
    expect(pinMatches(undefined, "482913")).toBe(false);
    expect(pinMatches(482913, "482913")).toBe(false);
  });
});

describe("POS session", () => {
  const fp = pinFingerprint("482913", secret);

  it("is valid until it expires", () => {
    const token = createSessionToken(fp, secret, later(12));

    expect(verifySessionToken(token, fp, secret, now)).toBe(true);
    expect(verifySessionToken(token, fp, secret, later(13))).toBe(false);
  });

  it("signs everyone out when the PIN changes", () => {
    const token = createSessionToken(fp, secret, later(12));

    expect(verifySessionToken(token, pinFingerprint("111111", secret), secret, now)).toBe(false);
  });

  it("refuses a tampered or missing token", () => {
    const token = createSessionToken(fp, secret, later(12));
    const [, sig] = token.split(".");

    expect(verifySessionToken(`${later(1000).getTime()}.${sig}`, fp, secret, now)).toBe(false);
    expect(verifySessionToken(undefined, fp, secret, now)).toBe(false);
    expect(verifySessionToken("garbage", fp, secret, now)).toBe(false);
  });

  it("never puts the PIN itself in the token", () => {
    expect(createSessionToken(fp, secret, later(12))).not.toContain("482913");
  });
});
