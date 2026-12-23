"use client";
import { Children, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

interface RailProps {
  heading: string;
  children: ReactNode;
  action?: ReactNode;
  itemClass?: string;
}

export function Rail({
  heading,
  children,
  action,
  itemClass = "w-[42vw] sm:w-[200px] xl:w-[220px]",
}: RailProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const move = (dir: number) =>
    ref.current?.scrollBy({
      left: dir * ref.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  const arrow =
    "grid size-11 place-items-center rounded-md bg-panel transition hover:bg-primary hover:text-black disabled:pointer-events-none disabled:opacity-35";

  return (
    <section className="reveal pt-16 md:pt-24">
      <div className="gutter mb-6 flex items-end justify-between gap-4">
        <h2 className="display text-4xl md:text-6xl">{heading}</h2>
        <div className="flex items-center gap-2">
          {action}
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edge.start}
            aria-label={`Scroll ${heading} back`}
            className={`${arrow} max-sm:hidden`}
          >
            <FaArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edge.end}
            aria-label={`Scroll ${heading} forward`}
            className={`${arrow} max-sm:hidden`}
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
      <ul
        ref={ref}
        onScroll={measure}
        className="gutter no-bar flex snap-x snap-proximity scroll-px-(--gutter) gap-4 overflow-x-auto py-1 lg:gap-6"
      >
        {Children.map(children, (child) => (
          <li className={`shrink-0 snap-start ${itemClass}`}>{child}</li>
        ))}
      </ul>
    </section>
  );
}
