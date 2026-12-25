import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TitlePage } from "@/components/TitlePage";
import { img } from "@/lib/format";
import { getTitle } from "@/lib/tmdb";

interface Props {
  params: Promise<{ seriesId: string }>;
}

// Build each page on its first visit, then serve it from the cache for a day.
export const revalidate = 86400;
export const generateStaticParams = () => [];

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
