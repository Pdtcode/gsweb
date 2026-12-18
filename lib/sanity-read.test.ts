import { afterEach, describe, expect, it, vi } from "vitest";

import { readTokenSource, sanityReadConfig, withReadLogging } from "@/lib/sanity-read";

afterEach(() => {
  vi.restoreAllMocks();
});

const env = (vars: Record<string, string | undefined>) => ({
  NEXT_PUBLIC_SANITY_PROJECT_ID: "proj",
  NEXT_PUBLIC_SANITY_DATASET: "production",
  ...vars,
});

describe("the website's Sanity read client", () => {
  it("reads with the read-only key, so it keeps working once the dataset is private", () => {
    const config = sanityReadConfig(env({ SANITY_READ_TOKEN: "read-key", SANITY_API_TOKEN: "write-key" }));

    expect(config.token).toBe("read-key");
    expect(readTokenSource(env({ SANITY_READ_TOKEN: "read-key", SANITY_API_TOKEN: "write-key" }))).toBe("read");
  });

  it("falls back to the server's write key until the read key is set", () => {
    expect(sanityReadConfig(env({ SANITY_API_TOKEN: "write-key" })).token).toBe("write-key");
    expect(readTokenSource(env({ SANITY_API_TOKEN: "write-key" }))).toBe("api-fallback");
  });

  it("still works without any key while the dataset is public", () => {
    expect(sanityReadConfig(env({})).token).toBeUndefined();
    expect(readTokenSource(env({ SANITY_READ_TOKEN: "  " }))).toBe("none");
  });

  // With a key, Sanity also returns unpublished drafts ("drafts.…" ids). The
  // public reads never saw them, so neither must the shop.
  it("only ever sees published documents, never Studio drafts", () => {
    expect(sanityReadConfig(env({ SANITY_READ_TOKEN: "read-key" })).perspective).toBe("published");
    expect(sanityReadConfig(env({})).perspective).toBe("published");
  });

  it("uses the CDN for pages and the live API where freshness matters (checkout prices)", () => {
    expect(sanityReadConfig(env({}), { cdn: true }).useCdn).toBe(true);
    expect(sanityReadConfig(env({}), { cdn: false }).useCdn).toBe(false);
  });

  it("points at the configured project and dataset", () => {
    expect(sanityReadConfig(env({}))).toMatchObject({ projectId: "proj", dataset: "production" });
  });
});

describe("logging failed Sanity reads", () => {
  // A real SanityClient keeps its state in private (#) fields, which break
  // behind a Proxy; the wrapped client must still run its other methods
  it("keeps a client's other methods working, private fields included", async () => {
    class WithPrivate {
      #secret = "ok";
      async fetch(_query: string) {
        return this.#secret;
      }
      config() {
        return this.#secret;
      }
    }
    const client = withReadLogging(new WithPrivate(), "cdn");

    expect(client.config()).toBe("ok");
    expect(await client.fetch("*")).toBe("ok");
  });

  it("logs which client and query failed, with the status, then rethrows", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const failure = Object.assign(new Error("Unauthorized"), { statusCode: 401 });
    const client = withReadLogging({ fetch: vi.fn(async (_query: string) => Promise.reject(failure)) }, "cdn");

    await expect(client.fetch('*[_type == "product"]{ name }')).rejects.toBe(failure);
    expect(error).toHaveBeenCalledWith(
      '[sanity] read-failed client=cdn status=401 query="*[_type == \\"product\\"]{ name }" error=Unauthorized',
    );
  });

  it("keeps the log line short for long queries, and passes results straight through", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const failing = withReadLogging({ fetch: vi.fn(async (_query: string) => Promise.reject(new Error("timeout"))) }, "live");

    await expect(failing.fetch("x".repeat(500))).rejects.toThrow("timeout");
    expect(String(error.mock.calls[0][0]).length).toBeLessThan(220);

    const ok = withReadLogging({ fetch: vi.fn(async (_query: string) => [1, 2]) }, "live");

    expect(await ok.fetch("*")).toEqual([1, 2]);
  });
});
