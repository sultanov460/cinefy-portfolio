import type { Title } from "./types";

export const img = (path: string, size: string) =>
  `https://image.tmdb.org/t/p/${size}${path}`;

export const hrefOf = (t: Pick<Title, "id" | "kind">) =>
  `/${t.kind === "tv" ? "series" : "movies"}/${t.id}`;

export const yearOf = (date: string) => date.slice(0, 4);

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const shortDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

export const runtime = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ");
};

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

export const ageBetween = (from: string, to?: string | null) => {
  const a = new Date(from);
  const b = to ? new Date(to) : new Date();
  const hadBirthday =
    b.getUTCMonth() > a.getUTCMonth() ||
    (b.getUTCMonth() === a.getUTCMonth() && b.getUTCDate() >= a.getUTCDate());
  return b.getUTCFullYear() - a.getUTCFullYear() - (hadBirthday ? 0 : 1);
};
