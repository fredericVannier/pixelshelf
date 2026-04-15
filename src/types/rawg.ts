/**
 * Raw RAWG API types — as returned by the API, before Zod parsing.
 * All optional fields use `| null` to reflect RAWG's actual behavior.
 */

export type RawgPlatform = {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
};

export type RawgGenre = {
  id: number;
  name: string;
  slug: string;
};

export type RawgRating = {
  id: number;
  title: string;
  count: number;
  percent: number;
};

export type RawgScreenshot = {
  id: number;
  image: string;
};

export type RawgGame = {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number;
  ratings_count: number;
  metacritic: number | null;
  platforms: RawgPlatform[] | null;
  genres: RawgGenre[] | null;
  ratings: RawgRating[];
  short_screenshots: RawgScreenshot[] | null;
  description_raw?: string | null;
  website?: string | null;
  developers?: Array<{ id: number; name: string; slug: string }> | null;
  publishers?: Array<{ id: number; name: string; slug: string }> | null;
};

export type RawgPaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
