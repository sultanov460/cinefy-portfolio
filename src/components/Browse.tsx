import Link from "next/link";
import { notFound } from "next/navigation";
import { discover, SORTS, type SortKey } from "@/lib/tmdb";
import type { Kind } from "@/lib/types";
import { TitleGrid } from "./TitleCard";

export type BrowseParams = Promise<{ sort?: string; page?: string }>;

interface BrowseProps {
  heading: string;
  kind: Kind;
  basePath: string;
  genre?: string;
  searchParams: BrowseParams;
}

export async function Browse({
  heading,
  kind,
  basePath,
  genre,
  searchParams,
}: BrowseProps) {
  const query = await searchParams;
  const sort: SortKey =
    query.sort && Object.hasOwn(SORTS, query.sort)
      ? (query.sort as SortKey)
      : "popular";
  const page = Math.min(Math.max(1, Math.floor(Number(query.page)) || 1), 500);
  const { titles, pages } = await discover(kind, { sort, page, genre });
  if (!titles.length && page > 1) notFound();

  const link = (s: string, p: number) =>
    `${basePath}?${new URLSearchParams({ sort: s, page: String(p) })}`;

  return (
    <div className="gutter pt-32 md:pt-40">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h1 className="display unmask text-7xl md:text-9xl">{heading}</h1>
        <nav aria-label="Sort" className="flex gap-1 rounded-lg bg-panel p-1">
          {(Object.keys(SORTS) as SortKey[]).map((key) => (
            <Link
              key={key}
              href={link(key, 1)}
              scroll={false}
              aria-current={key === sort ? "true" : undefined}
              className={`flex min-h-11 items-center rounded-md px-4 font-semibold transition ${key === sort ? "bg-primary text-black" : "hover:bg-white/10"}`}
            >
              {SORTS[key].label}
            </Link>
          ))}
        </nav>
      </div>
      {titles.length ? (
        <TitleGrid titles={titles} />
      ) : (
        <p className="py-20 text-xl text-mute">
          The catalog isn&apos;t responding. Reload the page in a minute.
        </p>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-14 flex items-center justify-center gap-4">
          {page > 1 && (
            <Link href={link(sort, page - 1)} className="btn btn-ghost">
              Previous
            </Link>
          )}
          <span className="text-mute">
            Page {page} of {pages}
          </span>
          {page < pages && (
            <Link href={link(sort, page + 1)} className="btn btn-main">
              Next
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
