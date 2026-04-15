import { z } from "zod/v4";

const envSchema = z.object({
  RAWG_API_KEY: z.string().min(1, "RAWG_API_KEY is required"),
  REVALIDATE_SECRET: z.string().min(1, "REVALIDATE_SECRET is required"),
  NEXT_PUBLIC_SITE_URL: z.url("NEXT_PUBLIC_SITE_URL must be a valid URL"),
});

/**
 * Validated environment variables.
 * Throws at startup if any required variable is missing or malformed.
 *
 * Usage: import { env } from "@/lib/env"
 */
export const env = envSchema.parse({
  RAWG_API_KEY: process.env.RAWG_API_KEY,
  REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
