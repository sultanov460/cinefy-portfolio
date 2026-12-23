import type { Metadata } from "next";
import Link from "next/link";
import { FilmReel } from "@/components/FilmReel";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { TitleCard } from "@/components/TitleCard";
import { TopTen } from "@/components/TopTen";
import { getTrending, getUpcoming } from "@/lib/tmdb";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [films, series, upcoming] = await Promise.all([
    getTrending("movie"),
    getTrending("tv"),
    getUpcoming(),
  ]);

  // Alternate films and series so the slideshow and the reel show both.
  const mixed = films.flatMap((f, i) => (series[i] ? [f, series[i]] : [f]));
  const slides = mixed.filter((t) => t.backdrop && t.overview).slice(0, 6);
  const reel = mixed.filter((t) => t.poster).slice(0, 16);

  if (!films.length && !series.length)
    return (
      <div className="gutter pt-48">
        <h1 className="display text-6xl">The catalog isn&apos;t responding</h1>
        <p className="mt-4 text-lg text-mute">Reload the page in a minute.</p>
      </div>
    );

  const all = (href: string, label: string) => (
    <Link
      href={href}
      className="flex min-h-11 items-center px-3 font-bold whitespace-nowrap text-primary underline-offset-4 hover:underline"
    >
      {label}
    </Link>
  );

  return (
    <>
      <Hero titles={slides} />
      <TopTen titles={films} />
      <Rail heading="Trending series" action={all("/series", "All series")}>
        {series.map((t) => (
          <TitleCard key={t.id} title={t} />
        ))}
      </Rail>
      {reel.length > 5 && <FilmReel titles={reel} />}
      {upcoming.length > 0 && (
        <Rail heading="Coming to cinemas" action={all("/movies", "All films")}>
          {upcoming.map((t) => (
            <TitleCard key={t.id} title={t} releaseDate />
          ))}
        </Rail>
      )}
    </>
  );
}
