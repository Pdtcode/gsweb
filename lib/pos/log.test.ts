import { afterEach, describe, expect, it, vi } from "vitest";

import { formatPosLog, maskEmail, posLog, posLogError } from "@/lib/pos/log";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POS step log lines", () => {
  it("puts the step first, then each field as key=value, so a search finds every step of one order", () => {
    expect(formatPosLog("sale.started", { order: "POS-20261214-AB12", method: "qr", total: 89.25 })).toBe(
      "[pos] sale.started order=POS-20261214-AB12 method=qr total=89.25",
    );
  });

  it("leaves out empty fields", () => {
    expect(formatPosLog("paid", { order: "POS-1", by: null, discount: undefined, via: "webhook" })).toBe(
      "[pos] paid order=POS-1 via=webhook",
    );
  });

  it("quotes values with spaces or quotes so each line stays one line", () => {
    expect(formatPosLog("refused", { reason: 'Not enough "stock"\nnow' })).toBe(
      '[pos] refused reason="Not enough \\"stock\\"\\nnow"',
    );
  });

  it("writes normal steps as info and failures as errors with the reason", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    posLog("paid", { order: "POS-1" });
    posLogError("transfer.failed", { order: "POS-1" }, new Error("No such account"));

    expect(info).toHaveBeenCalledWith("[pos] paid order=POS-1");
    expect(error).toHaveBeenCalledWith('[pos] transfer.failed order=POS-1 error="No such account"');
  });

  it("hides most of a customer's email address", () => {
    expect(maskEmail("sam.lee@example.com")).toBe("s***@example.com");
    expect(maskEmail("not-an-email")).toBe("***");
  });
});
