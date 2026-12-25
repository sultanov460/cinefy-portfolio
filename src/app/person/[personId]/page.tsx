import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TitleGrid } from "@/components/TitleCard";
import { ageBetween, img, longDate } from "@/lib/format";
import { getPerson } from "@/lib/tmdb";

interface Props {
  params: Promise<{ personId: string }>;
}

// Build each page on its first visit, then serve it from the cache for a day.
export const revalidate = 86400;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = await getPerson((await params).personId);
  if (!person) return { title: "Person not found" };
  return {
    title: person.name,
    description: person.biography.slice(0, 160) || undefined,
  };
}

export default async function PersonPage({ params }: Props) {
  const p = await getPerson((await params).personId);
  if (!p) notFound();

  const facts: [string, string | null][] = [
    ["Known for", p.job],
    [
      "Born",
      p.birthday &&
        `${longDate(p.birthday)}${p.deathday ? "" : ` (age ${ageBetween(p.birthday)})`}`,
    ],
    [
      "Died",
      p.deathday &&
        `${longDate(p.deathday)}${p.birthday ? ` (aged ${ageBetween(p.birthday, p.deathday)})` : ""}`,
    ],
    ["Birthplace", p.birthplace],
  ];
  const [intro, ...rest] = p.biography.split(/\n+/).filter(Boolean);

  return (
    <div className="gutter pt-32 md:pt-40">
      <div className="grid gap-10 md:grid-cols-[clamp(240px,28vw,400px)_1fr] md:gap-16">
        <div className="rise max-md:w-52">
          {p.photo && (
            <img
              src={img(p.photo, "h632")}
              alt={p.name}
              className="aspect-4/5 w-full rounded-lg object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <h1 className="display unmask text-[clamp(3.4rem,9vw,8rem)]">{p.name}</h1>
          <dl className="mt-8 max-w-2xl border-t border-line">
            {facts.map(
              ([label, value]) =>
                value && (
                  <div
                    key={label}
                    className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3"
                  >
                    <dt className="text-mute">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ),
            )}
          </dl>
          {intro && <p className="mt-8 max-w-[65ch] text-lg">{intro}</p>}
          {rest.length > 0 && (
            <details className="mt-4 max-w-[65ch] text-lg">
              <summary className="min-h-11 cursor-pointer py-2 font-bold text-primary">
                Full biography
              </summary>
              {rest.map((text, i) => (
                <p key={i} className="mt-4">
                  {text}
                </p>
              ))}
            </details>
          )}
        </div>
      </div>
      {p.credits.length > 0 && (
        <section className="mt-20 md:mt-28">
          <h2 className="display mb-8 text-5xl md:text-6xl">Films and series</h2>
          <TitleGrid titles={p.credits} />
        </section>
      )}
    </div>
  );
}
