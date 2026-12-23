import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TitlePage } from "@/components/TitlePage";
import { img } from "@/lib/format";
import { getTitle } from "@/lib/tmdb";

interface Props {
  params: Promise<{ seriesId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seriesId } = await params;
  const title = await getTitle("tv", seriesId);
  if (!title) return { title: "Not found" };
  return {
    title: title.title,
    description: title.overview,
    alternates: { canonical: `/series/${seriesId}` },
    openGraph: {
      title: title.title,
      description: title.overview,
      images: title.backdrop ? [img(title.backdrop, "w1280")] : [],
    },
  };
}

export default async function Page({ params }: Props) {
  const { seriesId } = await params;
  const title = await getTitle("tv", seriesId);
  if (!title) notFound();
  return <TitlePage title={title} />;
}
