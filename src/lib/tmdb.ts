import "server-only";
import type { Genre, Kind, PersonDetails, Title, TitleDetails } from "./types";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY ?? "";
const BASE_URL =
  process.env.NEXT_PUBLIC_TMDB_BASE_URL ?? "https://api.themoviedb.org/3";

 
async function get(
  path: string,
  params: Record<string, string> = {},
  revalidate = 3600,
  strict = false,
): Promise<any | null> {
  const query = new URLSearchParams({
    language: "en-US",
    ...params,
    api_key: API_KEY,
  });
  try {
    const res = await fetch(`${BASE_URL}${path}?${query}`, {
      next: { revalidate },
    });
    if (res.ok) return await res.json();
    if (res.status === 404) return null;
    throw new Error(`TMDB ${res.status}`);
  } catch (error) {
    console.error(`TMDB request failed on ${path}`);
    // A cached page must not turn a temporary TMDB failure into a saved 404.
    if (strict) throw error;
    return null;
  }
}

function toTitle(raw: any, fallback: Kind): Title {
  const kind: Kind =
    raw.media_type === "tv" || raw.media_type === "movie"
      ? raw.media_type
      : fallback;
  return {
    id: raw.id,
    kind,
    title: raw.title ?? raw.name ?? "Untitled",
    date: raw.release_date || raw.first_air_date || "",
    rating: raw.vote_count === 0 ? 0 : (raw.vote_average ?? 0),
    poster: raw.poster_path ?? null,
    backdrop: raw.backdrop_path ?? null,
    overview: raw.overview ?? "",
  };
}

const list = (data: any, kind: Kind): Title[] =>
  (data?.results ?? []).map((r: any) => toTitle(r, kind));

export const getTrending = async (kind: Kind) =>
  list(await get(`/trending/${kind}/week`), kind);

export async function getUpcoming(): Promise<Title[]> {
  const today = new Date().toISOString().slice(0, 10);
  const titles = list(await get("/movie/upcoming", { page: "1" }), "movie");
  // TMDB also lists films already in cinemas here, so keep the future ones.
  const future = titles
    .filter((t) => t.date > today)
    .sort((a, b) => a.date.localeCompare(b.date));
  return future.length >= 5 ? future : titles;
}

export const getGenres = async (): Promise<Genre[]> =>
  (await get("/genre/movie/list", {}, 86400))?.genres ?? [];

export const SORTS = {
  popular: { label: "Popular", value: "popularity.desc" },
  rated: { label: "Top rated", value: "vote_average.desc" },
  newest: { label: "Newest", value: "date" },
} as const;
export type SortKey = keyof typeof SORTS;

export async function discover(
  kind: Kind,
  { sort, page, genre }: { sort: SortKey; page: number; genre?: string },
) {
  const dateField = kind === "movie" ? "primary_release_date" : "first_air_date";
  const params: Record<string, string> = {
    page: String(page),
    include_adult: "false",
    sort_by: sort === "newest" ? `${dateField}.desc` : SORTS[sort].value,
  };
  if (genre) params.with_genres = genre;
  if (sort === "rated") params["vote_count.gte"] = "500";
  if (sort === "newest") {
    params[`${dateField}.lte`] = new Date().toISOString().slice(0, 10);
    params["vote_count.gte"] = "20";
  }
  const data = await get(`/discover/${kind}`, params);
  return {
    titles: list(data, kind),
    // TMDB refuses pages above 500.
    pages: Math.min(data?.total_pages ?? 1, 500),
  };
}

export async function search(query: string): Promise<Title[]> {
  const data = await get("/search/multi", { query, include_adult: "false" }, 300);
  return (data?.results ?? [])
    .filter((r: any) => r.media_type !== "person")
    .map((r: any) => toTitle(r, "movie"));
}

export async function getTitle(
  kind: Kind,
  id: string,
): Promise<TitleDetails | null> {
  if (!/^\d+$/.test(id)) return null;
  const raw = await get(`/${kind}/${id}`, {
    append_to_response: "credits,videos,recommendations",
  }, 86400, true);
  if (!raw) return null;

  const videos = (raw.videos?.results ?? []).filter(
    (v: any) => v.site === "YouTube" && ["Trailer", "Teaser"].includes(v.type),
  );
  videos.sort(
    (a: any, b: any) =>
      Number(b.type === "Trailer") - Number(a.type === "Trailer") ||
      Number(b.official) - Number(a.official),
  );

  return {
    ...toTitle({ ...raw, media_type: kind }, kind),
    tagline: raw.tagline ?? "",
    genres: raw.genres ?? [],
    runtime: raw.runtime ?? null,
    seasons: raw.number_of_seasons ?? null,
    episodes: raw.number_of_episodes ?? null,
    status: raw.status ?? "",
    votes: raw.vote_count ?? 0,
    budget: raw.budget ?? 0,
    revenue: raw.revenue ?? 0,
    language: raw.spoken_languages?.[0]?.english_name ?? "",
    country: raw.production_countries?.[0]?.name ?? "",
    makers: (kind === "movie"
      ? (raw.credits?.crew ?? []).filter((c: any) => c.job === "Director")
      : (raw.created_by ?? [])
    ).map((p: any) => ({ id: p.id, name: p.name })),
    cast: (raw.credits?.cast ?? []).slice(0, 20).map((c: any) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      photo: c.profile_path ?? null,
    })),
    trailers: videos.slice(0, 4).map((v: any) => ({ key: v.key, name: v.name })),
    similar: list(raw.recommendations, kind),
  };
}

export async function getPerson(id: string): Promise<PersonDetails | null> {
  if (!/^\d+$/.test(id)) return null;
  const raw = await get(`/person/${id}`, {
    append_to_response: "combined_credits",
  }, 86400, true);
  if (!raw) return null;

  const seen = new Set<string>();
  const credits: Title[] = (raw.combined_credits?.cast ?? [])
    .filter((c: any) => {
      const key = `${c.media_type}-${c.id}`;
      if (seen.has(key) || !c.poster_path) return false;
      seen.add(key);
      return true;
    })
    .sort((a: any, b: any) => (b.vote_count ?? 0) - (a.vote_count ?? 0))
    .slice(0, 18)
    .map((c: any) => toTitle(c, "movie"));

  return {
    id: raw.id,
    name: raw.name,
    photo: raw.profile_path ?? null,
    job: raw.known_for_department ?? "",
    birthday: raw.birthday ?? null,
    deathday: raw.deathday ?? null,
    birthplace: raw.place_of_birth ?? null,
    biography: raw.biography ?? "",
    credits,
  };
}
