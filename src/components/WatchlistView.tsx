"use client";
import Link from "next/link";
import { useWatchlist } from "@/lib/watchlist";
import { TitleGrid } from "./TitleCard";

export function WatchlistView() {
  const { items } = useWatchlist();
  return (
    <div className="gutter pt-32 md:pt-40">
      <h1 className="display unmask mb-10 text-7xl md:text-9xl">Watchlist</h1>
      {items.length ? (
        <TitleGrid titles={items} />
      ) : (
        <div className="py-10">
          <p className="mb-6 max-w-[50ch] text-xl text-mute">
            Nothing saved yet. Press the bookmark on any poster and it will wait
            for you here, on this device.
          </p>
          <Link href="/movies" className="btn btn-main">
            Browse popular films
          </Link>
        </div>
      )}
    </div>
  );
}
