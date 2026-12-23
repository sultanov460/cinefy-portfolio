"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { hrefOf, img, yearOf } from "@/lib/format";
import type { Title } from "@/lib/types";

export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<{ q: string; titles: Title[] } | null>(null);
  const router = useRouter();
  const q = query.trim();

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.(
        "input, textarea, select, dialog",
      );
      if (
        (e.key === "/" && !typing) ||
        (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))
      ) {
        e.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (q.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/multi-search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        if (res.ok) setFound({ q, titles: (await res.json()).results });
      } catch {
        // Aborted because the query changed, or offline: keep the last list.
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q]);

  const close = () => dialog.current?.close();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!q) return;
    close();
    router.push(`/search/${encodeURIComponent(q)}`);
  };

  // Arrow keys walk through the input and the results.
  const walk = (e: KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const stops = [
      ...dialog.current!.querySelectorAll<HTMLElement>("input, [data-hit]"),
    ];
    const i = stops.indexOf(document.activeElement as HTMLElement);
    const next = stops[i + (e.key === "ArrowDown" ? 1 : -1)];
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  const titles = q.length >= 2 ? (found?.titles ?? []) : [];

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="flex h-11 items-center gap-3 rounded-md px-3 font-semibold transition hover:bg-white/12"
      >
        <FaMagnifyingGlass size={17} />
        <span className="max-md:sr-only">Search</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search films and series"
        onKeyDown={walk}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="mt-[8vh] w-[min(94vw,760px)] overflow-hidden rounded-xl bg-panel text-white"
      >
        <form onSubmit={submit} className="flex items-center gap-2 border-b border-line p-3 pl-5">
          <FaMagnifyingGlass className="shrink-0 text-mute" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Film or series title"
            aria-label="Film or series title"
            className="h-12 min-w-0 grow bg-transparent px-2 text-xl outline-none placeholder:text-mute [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-white/10"
          >
            <FaXmark size={18} />
          </button>
        </form>
        <div className="max-h-[62vh] overflow-y-auto p-2">
          {titles.slice(0, 7).map((t) => (
            <Link
              key={`${t.kind}-${t.id}`}
              href={hrefOf(t)}
              onClick={close}
              data-hit
              className="flex items-center gap-4 rounded-lg p-2 outline-none hover:bg-white/8 focus-visible:bg-white/12"
            >
              <span className="h-18 w-12 shrink-0 overflow-hidden rounded bg-line">
                {t.poster && (
                  <img src={img(t.poster, "w92")} alt="" className="size-full object-cover" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-bold">{t.title}</span>
                <span className="text-mute">
                  {[t.kind === "tv" ? "Series" : "Film", yearOf(t.date)]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </span>
            </Link>
          ))}
          {titles.length > 0 && (
            <button
              type="button"
              onClick={submit}
              data-hit
              className="mt-1 w-full rounded-lg p-3 text-left font-bold text-primary outline-none hover:bg-white/8 focus-visible:bg-white/12"
            >
              See all results for “{q}”
            </button>
          )}
          {titles.length === 0 && (
            <p className="p-4 text-mute" role="status">
              {q.length < 2
                ? "Type at least two letters."
                : found?.q === q
                  ? `Nothing found for “${q}”. Check the spelling or try the original title.`
                  : "Searching…"}
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
