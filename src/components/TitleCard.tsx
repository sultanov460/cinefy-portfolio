import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { hrefOf, img, shortDate, yearOf } from "@/lib/format";
import type { Title } from "@/lib/types";
import { SaveButton } from "./SaveButton";

export function TitleCard({
  title,
  releaseDate = false,
}: {
  title: Title;
  releaseDate?: boolean;
}) {
  return (
    <article className="group relative">
      <Link href={hrefOf(title)} className="block">
        <div className="relative aspect-2/3 overflow-hidden rounded-lg bg-panel">
          {title.poster ? (
            <img
              src={img(title.poster, "w342")}
              srcSet={`${img(title.poster, "w342")} 342w, ${img(title.poster, "w500")} 500w`}
              sizes="(min-width: 1024px) 220px, 45vw"
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
            />
          ) : (
            <p className="display flex size-full items-end p-4 text-3xl text-mute">
              {title.title}
            </p>
          )}
          <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out-soft group-hover:scale-x-100" />
        </div>
        <h3 className="mt-3 truncate font-bold transition-colors group-hover:text-primary">
          {title.title}
        </h3>
        <p className="flex items-center gap-3 text-[15px] text-mute">
          {title.rating > 0 && (
            <span className="flex items-center gap-1.5 text-white">
              <FaStar className="text-primary" size={13} aria-hidden />
              <span className="sr-only">Rated</span>
              {title.rating.toFixed(1)}
            </span>
          )}
          {title.date
            ? releaseDate
              ? shortDate(title.date)
              : yearOf(title.date)
            : "Date to be announced"}
        </p>
      </Link>
      <SaveButton title={title} compact />
    </article>
  );
}

export function TitleGrid({ titles }: { titles: Title[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-6 2xl:grid-cols-6">
      {titles.map((t) => (
        <div key={`${t.kind}-${t.id}`} className="reveal min-w-0">
          <TitleCard title={t} />
        </div>
      ))}
    </div>
  );
}
