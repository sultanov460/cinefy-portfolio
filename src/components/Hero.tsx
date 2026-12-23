"use client";
import Link from "next/link";
import { useState } from "react";
import { FaPause, FaPlay, FaStar } from "react-icons/fa6";
import { hrefOf, img, yearOf } from "@/lib/format";
import type { Title } from "@/lib/types";
import { SaveButton } from "./SaveButton";

export function Hero({ titles }: { titles: Title[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = titles[active];
  if (!current) return null;

  return (
    <section
      aria-label="Trending this week"
      className={`relative flex min-h-[min(100svh,960px)] flex-col justify-end overflow-hidden ${paused ? "is-paused" : ""}`}
    >
      <div className="sink absolute inset-0">
        {titles.map((t, i) => (
          <div
            key={`${t.kind}-${t.id}`}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            {/* Only the visible frame and the next one are requested. */}
            {(i === active || i === (active + 1) % titles.length) && (
              <img
                src={img(t.backdrop!, "w1280")}
                srcSet={`${img(t.backdrop!, "w780")} 780w, ${img(t.backdrop!, "w1280")} 1280w, ${img(t.backdrop!, "original")} 3840w`}
                sizes="100vw"
                alt=""
                fetchPriority={i === 0 ? "high" : "auto"}
                className={`size-full object-cover object-top ${i === active ? "drift" : ""}`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-body via-body/45 to-body/20" />
      <div className="absolute inset-0 bg-linear-to-r from-body/80 to-transparent to-65%" />
      <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-body/85 to-transparent" />

      <div className="gutter relative pt-32 pb-8 md:pb-12">
        <div key={`${current.kind}-${current.id}`} className="max-w-3xl">
          <h1 className="display unmask text-[clamp(3.4rem,10vw,8.5rem)]">
            <Link href={hrefOf(current)}>{current.title}</Link>
          </h1>
          <p className="rise mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 font-bold [--i:3]">
            <span className="flex items-center gap-2">
              <FaStar className="text-primary" aria-hidden />
              {current.rating.toFixed(1)}
            </span>
            <span>{yearOf(current.date)}</span>
            <span>{current.kind === "tv" ? "Series" : "Film"}</span>
          </p>
          <p className="rise mt-3 line-clamp-3 max-w-[58ch] text-lg text-white/85 [--i:4]">
            {current.overview}
          </p>
          <div className="rise mt-7 flex flex-wrap gap-3 [--i:5]">
            <Link href={hrefOf(current)} className="btn btn-main">
              See details
            </Link>
            <SaveButton title={current} />
          </div>
        </div>

        <div className="mt-10 flex items-center gap-3 md:mt-14">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="grid size-11 shrink-0 place-items-center rounded-md bg-white/12 transition hover:bg-white/25"
          >
            {paused ? <FaPlay size={13} /> : <FaPause size={13} />}
          </button>
          <ol className="flex min-w-0 grow gap-2 md:gap-4">
            {titles.map((t, i) => (
              <li key={`${t.kind}-${t.id}`} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  aria-label={`Show ${t.title}`}
                  className={`block min-h-11 w-full pt-2 text-left transition-colors ${i === active ? "text-white" : "text-white/60 hover:text-white"}`}
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/25">
                    {i === active && (
                      <span
                        className="hero-progress block h-full bg-primary"
                        onAnimationEnd={() =>
                          setActive((active + 1) % titles.length)
                        }
                      />
                    )}
                  </span>
                  <span className="mt-2 hidden truncate text-[15px] font-semibold md:block">
                    {t.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
