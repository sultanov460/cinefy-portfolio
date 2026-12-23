import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { img, longDate, money, runtime, yearOf } from "@/lib/format";
import type { TitleDetails } from "@/lib/types";
import { Rail } from "./Rail";
import { SaveButton } from "./SaveButton";
import { TitleCard } from "./TitleCard";
import { TrailerButton } from "./TrailerButton";

export function TitlePage({ title: t }: { title: TitleDetails }) {
  const facts: [string, React.ReactNode][] = [
    [
      t.kind === "tv" ? "Created by" : "Directed by",
      t.makers.length > 0 &&
        t.makers.map((m, i) => (
          <span key={m.id}>
            {i > 0 && ", "}
            <Link href={`/person/${m.id}`} className="hover:text-primary">
              {m.name}
            </Link>
          </span>
        )),
    ],
    [t.kind === "tv" ? "First aired" : "Released", t.date && longDate(t.date)],
    ["Seasons", t.seasons && `${t.seasons} (${t.episodes} episodes)`],
    ["Status", t.status],
    ["Language", t.language],
    ["Country", t.country],
    ["Budget", t.budget > 0 && money(t.budget)],
    ["Box office", t.revenue > 0 && money(t.revenue)],
  ];

  return (
    <>
      <section className="relative">
        <div className="absolute inset-x-0 top-0 h-[78svh] overflow-hidden">
          {t.backdrop && (
            <img
              src={img(t.backdrop, "w1280")}
              alt=""
              fetchPriority="high"
              className="sink size-full object-cover object-top"
            />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-body via-body/70 to-body/25" />
          <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-body/85 to-transparent" />
        </div>

        <div className="gutter relative grid items-end gap-8 pt-[30svh] md:grid-cols-[clamp(220px,24vw,340px)_1fr] md:gap-14 md:pt-[26svh]">
          <div className="rise max-md:w-44">
            {t.poster && (
              <img
                src={img(t.poster, "w500")}
                alt={`Poster for ${t.title}`}
                className="aspect-2/3 w-full rounded-lg object-cover shadow-2xl shadow-black/70"
              />
            )}
          </div>
          <div className="min-w-0">
            <h1 className="display unmask text-[clamp(3.2rem,8vw,7.5rem)]">
              {t.title}
            </h1>
            {t.tagline && (
              <p className="rise mt-3 text-xl text-white/80 [--i:2]">{t.tagline}</p>
            )}
            <p className="rise mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 text-lg font-bold [--i:3]">
              {t.rating > 0 && (
                <span className="flex items-center gap-2">
                  <FaStar className="text-primary" aria-hidden />
                  {t.rating.toFixed(1)}
                  <span className="font-normal text-mute">
                    {t.votes.toLocaleString("en-US")} votes
                  </span>
                </span>
              )}
              {t.date && <span>{yearOf(t.date)}</span>}
              {!!t.runtime && <span>{runtime(t.runtime)}</span>}
            </p>
            <ul className="rise mt-4 flex flex-wrap gap-x-5 text-mute [--i:4]">
              {t.genres.map((g) => (
                <li key={g.id}>
                  {t.kind === "movie" ? (
                    <Link
                      href={`/genre/${g.id}`}
                      className="flex min-h-11 items-center underline decoration-line underline-offset-4 hover:text-primary hover:decoration-primary"
                    >
                      {g.name}
                    </Link>
                  ) : (
                    <span className="flex min-h-11 items-center">{g.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="rise mt-5 flex flex-wrap gap-3 [--i:5]">
              {t.trailers[0] && (
                <TrailerButton videoKey={t.trailers[0].key} name={t.trailers[0].name} />
              )}
              <SaveButton title={t} />
            </div>
          </div>
        </div>
      </section>

      <section className="gutter reveal mt-16 grid gap-12 md:mt-24 md:grid-cols-[1.5fr_1fr] md:gap-20">
        <p className="max-w-[60ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          {t.overview || "No synopsis yet."}
        </p>
        <dl className="border-t border-line">
          {facts.map(
            ([label, value]) =>
              !!value && (
                <div
                  key={label}
                  className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3"
                >
                  <dt className="text-mute">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ),
          )}
        </dl>
      </section>

      {t.cast.length > 0 && (
        <Rail heading="Cast" itemClass="w-[34vw] sm:w-[160px]">
          {t.cast.map((p) => (
            <Link key={p.id} href={`/person/${p.id}`} className="group block">
              <span className="display grid aspect-4/5 place-items-center overflow-hidden rounded-lg bg-panel text-5xl text-mute">
                {p.photo ? (
                  <img
                    src={img(p.photo, "w185")}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover grayscale transition duration-700 ease-out-soft group-hover:scale-105 group-hover:grayscale-0"
                  />
                ) : (
                  p.name[0]
                )}
              </span>
              <span className="mt-3 block leading-tight font-bold group-hover:text-primary">
                {p.name}
              </span>
              <span className="block truncate text-[15px] text-mute">{p.character}</span>
            </Link>
          ))}
        </Rail>
      )}

      {t.trailers.length > 1 && (
        <Rail heading="Trailers" itemClass="w-[78vw] sm:w-[400px]">
          {t.trailers.map((v) => (
            <TrailerButton key={v.key} videoKey={v.key} name={v.name} thumbnail />
          ))}
        </Rail>
      )}

      {t.similar.length > 0 && (
        <Rail heading="More like this">
          {t.similar.map((s) => (
            <TitleCard key={s.id} title={s} />
          ))}
        </Rail>
      )}
    </>
  );
}
