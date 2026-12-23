import type { Metadata } from "next";
import { Browse, type BrowseParams } from "@/components/Browse";

export const metadata: Metadata = {
  title: "Films",
  description: "Browse films by popularity, rating or release date.",
};

export default function Page({ searchParams }: { searchParams: BrowseParams }) {
  return (
    <Browse
      heading="Films"
      kind="movie"
      basePath="/movies"
      searchParams={searchParams}
    />
  );
}
