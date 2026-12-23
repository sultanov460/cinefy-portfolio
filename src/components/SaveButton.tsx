"use client";
import { FaBookmark, FaRegBookmark } from "react-icons/fa6";
import { useWatchlist } from "@/lib/watchlist";
import type { Title } from "@/lib/types";

export function SaveButton({
  title,
  compact = false,
}: {
  title: Title;
  compact?: boolean;
}) {
  const { has, toggle } = useWatchlist();
  const saved = has(title);
  const Icon = saved ? FaBookmark : FaRegBookmark;

  if (compact)
    return (
      <button
        type="button"
        onClick={() => toggle(title)}
        aria-pressed={saved}
        aria-label={`${saved ? "Remove" : "Save"} ${title.title}`}
        className={`absolute top-2 right-2 grid size-11 place-items-center rounded-md transition duration-300 active:scale-90 ${
          saved
            ? "bg-primary text-black"
            : "bg-black/65 text-white hover:bg-black focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
        }`}
      >
        <Icon size={16} />
      </button>
    );

  return (
    <button
      type="button"
      onClick={() => toggle(title)}
      aria-pressed={saved}
      className="btn btn-ghost"
    >
      <Icon className={saved ? "text-primary" : ""} />
      {saved ? "In watchlist" : "Add to watchlist"}
    </button>
  );
}
