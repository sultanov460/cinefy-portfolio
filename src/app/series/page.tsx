import type { Metadata } from "next";
import { Browse, type BrowseParams } from "@/components/Browse";

export const metadata: Metadata = {
  title: "Series",
  description: "Browse series by popularity, rating or release date.",
};

export default function Page({ searchParams }: { searchParams: BrowseParams }) {
  return (
    <Browse
      heading="Series"
      kind="tv"
      basePath="/series"
      searchParams={searchParams}
    />
  );
}
