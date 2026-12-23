export type Kind = "movie" | "tv";

export interface Genre {
  id: number;
  name: string;
}

export interface Title {
  id: number;
  kind: Kind;
  title: string;
  date: string;
  rating: number;
  poster: string | null;
  backdrop: string | null;
  overview: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  photo: string | null;
}

export interface TitleDetails extends Title {
  tagline: string;
  genres: Genre[];
  runtime: number | null;
  seasons: number | null;
  episodes: number | null;
  status: string;
  votes: number;
  budget: number;
  revenue: number;
  language: string;
  country: string;
  makers: { id: number; name: string }[];
  cast: CastMember[];
  trailers: { key: string; name: string }[];
  similar: Title[];
}

export interface PersonDetails {
  id: number;
  name: string;
  photo: string | null;
  job: string;
  birthday: string | null;
  deathday: string | null;
  birthplace: string | null;
  biography: string;
  credits: Title[];
}
