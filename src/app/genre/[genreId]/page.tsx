import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Browse, type BrowseParams } from "@/components/Browse";
import { getGenres } from "@/lib/tmdb";

interface Props {
  params: Promise<{ genreId: string }>;
  searchParams: BrowseParams;
}

const findGenre = async (id: string) =>
  (await getGenres()).find((g) => String(g.id) === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const genre = await findGenre((await params).genreId);
  if (!genre) return { title: "Genre not found" };
  return {
    title: `${genre.name} films`,
    description: `Popular, top rated and new ${genre.name.toLowerCase()} films.`,
  };
}

export default async function GenrePage({ params, searchParams }: Props) {
  const genre = await findGenre((await params).genreId);
  if (!genre) notFound();
  return (
    <Browse
      heading={genre.name}
      kind="movie"
      genre={String(genre.id)}
      basePath={`/genre/${genre.id}`}
      searchParams={searchParams}
    />
  );
}
