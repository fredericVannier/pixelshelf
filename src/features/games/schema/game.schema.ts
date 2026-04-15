import { z } from "zod/v4";

export const platformSchema = z.object({
  platform: z.object({
    id: z.number(),
    name: z.string(),
    slug: z.string(),
  }),
});

export const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
});

export const ratingSchema = z.object({
  id: z.number(),
  title: z.string(),
  count: z.number(),
  percent: z.number(),
});

export const gameSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  released: z.string().nullable(),
  background_image: z.string().nullable(),
  rating: z.number(),
  ratings_count: z.number(),
  metacritic: z.number().nullable(),
  platforms: z.array(platformSchema).nullable(),
  genres: z.array(genreSchema).nullable(),
  ratings: z.array(ratingSchema),
  short_screenshots: z
    .array(z.object({ id: z.number(), image: z.string() }))
    .nullable()
    .optional(),
  // Detail-only fields
  description_raw: z.string().nullable().optional(),
  website: z.string().nullable().optional(),
  developers: z
    .array(z.object({ id: z.number(), name: z.string(), slug: z.string() }))
    .nullable()
    .optional(),
  publishers: z
    .array(z.object({ id: z.number(), name: z.string(), slug: z.string() }))
    .nullable()
    .optional(),
});

export const paginatedGamesSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(gameSchema),
});

export type Game = z.infer<typeof gameSchema>;
export type PaginatedGames = z.infer<typeof paginatedGamesSchema>;
