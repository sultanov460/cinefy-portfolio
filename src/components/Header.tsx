"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { FaBars, FaBookmark, FaChevronDown, FaXmark } from "react-icons/fa6";
import type { Genre } from "@/lib/types";
import { useWatchlist } from "@/lib/watchlist";
import { Search } from "./Search";

const LINKS = [
  { href: "/movies", label: "Films" },
  { href: "/series", label: "Series" },
];

export function Logo() {
  return (
    <Link href="/" className="display text-4xl" aria-label="Cinefy, home">
      Cin<span className="text-primary">efy</span>
    </Link>
  );
}

export function Header({ genres }: { genres: Genre[] }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [genresOpen, setGenresOpen] = useState(false);
  const { items } = useWatchlist();

  const linkClass = (active: boolean) =>
    `flex h-11 items-center rounded-md px-3 font-semibold transition hover:bg-white/12 ${active ? "text-primary" : ""}`;
  const closeMenu = () => menu.current?.close();

  return (
    <header className="site-header gutter fixed inset-x-0 top-0 z-40 flex h-18 items-center justify-between gap-4">
      <div className="flex items-center gap-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(pathname.startsWith(l.href))}
            >
              {l.label}
            </Link>
          ))}
          <div
            className="relative"
            onMouseLeave={() => setGenresOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setGenresOpen(false);
            }}
            onKeyDown={(e) => e.key === "Escape" && setGenresOpen(false)}
          >
            <button
              type="button"
              onClick={() => setGenresOpen(!genresOpen)}
              onMouseEnter={() => setGenresOpen(true)}
              aria-expanded={genresOpen}
              className={`${linkClass(pathname.startsWith("/genre"))} gap-2`}
            >
              Genres
              <FaChevronDown
                size={11}
                className={`transition-transform ${genresOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`absolute top-full left-0 pt-2 transition duration-300 ease-out-soft ${genresOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0"}`}
            >
              <ul className="grid w-[460px] grid-cols-3 gap-1 rounded-xl bg-panel p-3 shadow-2xl shadow-black/60">
                {genres.map((g) => (
                  <li key={g.id}>
                    <Link
                      href={`/genre/${g.id}`}
                      onClick={() => setGenresOpen(false)}
                      className={`block rounded-md px-3 py-2 leading-tight hover:bg-primary hover:text-black ${pathname === `/genre/${g.id}` ? "text-primary" : ""}`}
                    >
                      {g.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-1">
        <Search />
        <Link href="/watchlist" className={`${linkClass(pathname === "/watchlist")} gap-3`}>
          <FaBookmark size={15} />
          <span className="max-md:sr-only">Watchlist</span>
          {items.length > 0 && (
            <span key={items.length} className="rise min-w-6 rounded bg-primary px-1.5 text-center text-[15px] leading-6 font-bold text-black">
              {items.length}
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-label="Open menu"
          className="grid size-11 place-items-center rounded-md md:hidden"
        >
          <FaBars size={20} />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-body p-5 text-white"
      >
        <div className="flex h-8 items-center justify-between">
          <span onClick={closeMenu}>
            <Logo />
          </span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-md"
          >
            <FaXmark size={24} />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-10 flex flex-col gap-3">
          {[...LINKS, { href: "/watchlist", label: "Watchlist" }].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={closeMenu}
              style={{ "--i": i } as React.CSSProperties}
              className="display rise text-6xl"
            >
              {l.label}
            </Link>
          ))}
          <h2 className="mt-8 text-mute">Genres</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {genres.map((g) => (
              <li key={g.id}>
                <Link
                  href={`/genre/${g.id}`}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center text-lg font-semibold"
                >
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
