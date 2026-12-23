import type { Metadata } from "next";
import Link from "next/link";
import { TitleGrid } from "@/components/TitleCard";
import { search } from "@/lib/tmdb";

interface Props {
  params: Promise<{ slug: string }>;
}

function decode(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Search: ${decode((await params).slug)}`,
    robots: { index: false },
  };
}

export default async function SearchPage({ params }: Props) {
  const query = decode((await params).slug);
  const titles = await search(query);

  return (
    <div className="gutter pt-32 md:pt-40">
      <h1 className="display unmask mb-10 text-6xl break-words md:text-8xl">
        “{query}”
      </h1>
      {titles.length ? (
        <TitleGrid titles={titles} />
      ) : (
        <div className="py-10">
          <p className="mb-6 max-w-[50ch] text-xl text-mute">
            Nothing found. Check the spelling, or try the original title.
          </p>
          <Link href="/movies" className="btn btn-main">
            Browse popular films
          </Link>
        </div>
      )}
    </div>
  );
}
