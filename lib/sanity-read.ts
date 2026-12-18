import { createClient, type ClientConfig, type SanityClient } from "@sanity/client";

import { formatLogLine } from "@/lib/log-line";

/**
 * The website's Sanity read clients (server only: the guard test
 * lib/sanity-clients.guard.test.ts keeps them out of the browser).
 *
 * The production dataset is private, so every read needs a key:
 *   SANITY_READ_TOKEN  a Viewer (read-only) token, preferred
 *   SANITY_API_TOKEN   the server's write token, used until the read one is set
 * Without either, reads only work while the dataset is public.
 *
 * Reads are pinned to published documents. With a key, Sanity would otherwise
 * also return unpublished Studio drafts, which the shop must never show.
 */
type Env = Record<string, string | undefined>;

export type ReadTokenSource = "read" | "api-fallback" | "none";

const present = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

export function readTokenSource(env: Env = process.env): ReadTokenSource {
  if (present(env.SANITY_READ_TOKEN)) return "read";
  if (present(env.SANITY_API_TOKEN)) return "api-fallback";

  return "none";
}

export function sanityReadConfig(env: Env = process.env, { cdn = true }: { cdn?: boolean } = {}): ClientConfig {
  return {
    projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || "arbp7h2s",
    dataset: env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2023-05-03",
    useCdn: cdn,
    perspective: "published",
    token: present(env.SANITY_READ_TOKEN) ?? present(env.SANITY_API_TOKEN),
  };
}

type Fetcher = { fetch: (...args: never[]) => Promise<unknown> };

/**
 * Logs a failed read (which client, the status, the start of the query) and
 * rethrows, so callers handle errors as before:
 *   [sanity] read-failed client=cdn status=401 query="*[_type == …" error=Unauthorized
 */
export function withReadLogging<T extends Fetcher>(client: T, label: string): T {
  const original = client.fetch.bind(client) as (...args: unknown[]) => Promise<unknown>;

  const fetch = async (...args: unknown[]) => {
    try {
      return await original(...args);
    } catch (error) {
      const query = typeof args[0] === "string" ? args[0].replace(/\s+/g, " ").trim() : "";
      const status = (error as { statusCode?: number })?.statusCode;

      console.error(
        formatLogLine("sanity", "read-failed", {
          client: label,
          status,
          query: query.length > 80 ? `${query.slice(0, 80)}…` : query,
          error: error instanceof Error ? error.message : String(error),
        }),
      );
      throw error;
    }
  };

  // Only fetch is replaced, on the real client: a Proxy would break the
  // client's private fields (#…) when its other methods run
  Object.defineProperty(client, "fetch", { value: fetch, configurable: true, writable: true });

  return client;
}

function makeClient(label: string, cdn: boolean): SanityClient {
  const source = readTokenSource();

  if (source !== "read" && process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    console.warn(
      `[sanity] read-client client=${label} token=${source}: set SANITY_READ_TOKEN (a Viewer token)` +
        (source === "none" ? "; without a key, reads stop working once the dataset is private" : ""),
    );
  }

  return withReadLogging(createClient(sanityReadConfig(process.env, { cdn })), label);
}

/** Pages and most reads: Sanity's CDN (up to ~60 s behind the Studio). */
export const sanityReadClient = makeClient("cdn", true);

/** Reads that must be current, e.g. checkout prices and the Spend & Save campaign. */
export const sanityLiveReadClient = makeClient("live", false);
