"use client";
import Link from "next/link";
import { useState } from "react";
import { FaShuffle, FaStar } from "react-icons/fa6";
import { hrefOf, img, yearOf } from "@/lib/format";
import type { Title } from "@/lib/types";
import { SaveButton } from "./SaveButton";

const LOOPS = 4;

/** A strip of posters that spins and stops on a random title. */
export function FilmReel({ titles }: { titles: Title[] }) {
  const n = titles.length;
  // The strip repeats LOOPS times; resting inside the first full copy
  // leaves frames visible on both sides.
  const [frame, setFrame] = useState(n);
  const [spinning, setSpinning] = useState(false);
  const picked = titles[frame % n];

  const spin = () => {
    if (spinning) return;
    let next = Math.floor(Math.random() * n);
    if (next === frame % n) next = (next + 1) % n;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrame(n + next);
      return;
    }
    setSpinning(true);
    setFrame((LOOPS - 2) * n + next);
  };

  const settle = () => {
    setSpinning(false);
    setFrame((f) => n + (f % n));
  };

  return (
    <section className="reveal mt-20 bg-panel py-14 md:mt-32 md:py-20">
      <div className="gutter mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="display text-5xl md:text-7xl">
            Can&apos;t choose? Spin the reel
          </h2>
          <p className="mt-3 max-w-[52ch] text-mute">
            We&apos;ll stop on one of this week&apos;s most watched titles.
          </p>
        </div>
        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="btn btn-main min-h-14 px-8 text-lg disabled:opacity-60"
        >
          <FaShuffle className={spinning ? "animate-spin" : ""} />
          {spinning ? "Spinning" : "Pick for me"}
        </button>
      </div>

      <div className="relative overflow-hidden bg-black [--f:clamp(140px,19vw,230px)]">
        <div className="perforated my-2" />
        <div
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && spinning) settle();
          }}
          className="flex will-change-transform"
          style={{
            transform: `translateX(calc(50vw - var(--f) * ${frame + 0.5}))`,
            transition: spinning
              ? "transform 3.4s cubic-bezier(0.12, 0.75, 0.12, 1)"
              : "none",
          }}
        >
          {Array.from({ length: LOOPS * n }, (_, i) => {
            const t = titles[i % n];
            const isPick = !spinning && i === frame;
            return (
              <div key={i} aria-hidden className="w-(--f) shrink-0 px-1">
                <img
                  src={img(t.poster!, "w342")}
                  alt=""
                  loading="lazy"
                  className={`aspect-2/3 w-full rounded-sm bg-panel object-cover ${
                    isPick
                      ? "opacity-100 transition-opacity duration-500"
                      : spinning
                        ? "opacity-80"
                        : "opacity-30 transition-opacity duration-500"
                  }`}
                />
              </div>
            );
          })}
        </div>
        <div className="perforated my-2" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-(--f) -translate-x-1/2 border-x-[3px] border-primary" />
      </div>

      <div
        aria-live="polite"
        className={`gutter mt-8 flex min-h-28 flex-col items-center gap-4 text-center transition-opacity duration-300 ${spinning ? "opacity-0" : "opacity-100"}`}
      >
        {!spinning && (
          <>
            <p className="display text-4xl md:text-5xl">{picked.title}</p>
            <p className="flex items-center gap-4 text-mute">
              <span className="flex items-center gap-1.5 text-white">
                <FaStar className="text-primary" size={14} aria-hidden />
                {picked.rating.toFixed(1)}
              </span>
              {yearOf(picked.date)}
              <span>{picked.kind === "tv" ? "Series" : "Film"}</span>
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href={hrefOf(picked)} className="btn btn-ghost">
                See details
              </Link>
              <SaveButton title={picked} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
