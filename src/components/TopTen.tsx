import Link from "next/link";
import { hrefOf, img } from "@/lib/format";
import type { Title } from "@/lib/types";
import { Rail } from "./Rail";

export function TopTen({ titles }: { titles: Title[] }) {
  return (
    <Rail
      heading="Top 10 films this week"
      itemClass="w-[62vw] sm:w-[290px] xl:w-[330px]"
    >
      {titles.slice(0, 10).map((t, i) => (
        <Link
          key={t.id}
          href={hrefOf(t)}
          aria-label={`Number ${i + 1}: ${t.title}`}
          className="group flex items-end"
        >
          <span
            aria-hidden
            className={`display -mb-[0.06em] w-[44%] shrink-0 text-right text-[clamp(9rem,38vw,13rem)] leading-[0.72] text-line transition-colors duration-500 group-hover:text-primary xl:text-[15rem] ${i === 9 ? "tracking-[-0.06em]" : ""}`}
          >
            {i + 1}
          </span>
          <span className="relative -ml-2 block aspect-2/3 grow overflow-hidden rounded-lg bg-panel">
            {t.poster && (
              <img
                src={img(t.poster, "w342")}
                alt=""
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
              />
            )}
          </span>
        </Link>
      ))}
    </Rail>
  );
}
