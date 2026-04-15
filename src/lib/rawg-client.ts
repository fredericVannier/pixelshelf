import { env } from "@/lib/env";

const RAWG_BASE_URL = "https://api.rawg.io/api";

type FetchOptions = Omit<RequestInit, "cache"> & {
  revalidate?: number | false;
  tags?: string[];
};

/**
 * Base fetch wrapper for the RAWG API.
 * Automatically appends the API key and configures Next.js cache.
 *
 * @param path  - RAWG endpoint path, e.g. "/games" or "/games/the-witcher-3"
 * @param options - Standard fetch options + Next.js cache control
 */
export async function rawgFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { revalidate, tags, ...init } = options;

  const url = new URL(`${RAWG_BASE_URL}${path}`);
  url.searchParams.set("key", env.RAWG_API_KEY);

  const res = await fetch(url.toString(), {
    ...init,
    next: {
      ...(revalidate !== undefined ? { revalidate } : {}),
      ...(tags ? { tags } : {}),
    },
  });

  if (!res.ok) {
    throw new Error(`RAWG API error: ${res.status} ${res.statusText} — ${url.pathname}`);
  }

  return res.json() as Promise<T>;
}
