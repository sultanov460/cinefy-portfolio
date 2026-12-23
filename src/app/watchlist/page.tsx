import type { Metadata } from "next";
import { WatchlistView } from "@/components/WatchlistView";

export const metadata: Metadata = {
  title: "Watchlist",
  robots: { index: false },
};

export default function Page() {
  return <WatchlistView />;
}
