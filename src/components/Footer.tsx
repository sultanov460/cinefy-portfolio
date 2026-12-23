import Link from "next/link";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="gutter mt-24 border-t border-line py-12 md:mt-32">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 font-semibold">
          {[
            ["/movies", "Films"],
            ["/series", "Series"],
            ["/watchlist", "Watchlist"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-11 items-center hover:text-primary">
              {label}
            </Link>
          ))}
          <a
            href="https://github.com/sultanov460/cinefy-portfolio"
            className="flex min-h-11 items-center hover:text-primary"
          >
            Source code
          </a>
        </nav>
      </div>
      <p className="mt-6 max-w-[70ch] text-[15px] text-mute">
        Cinefy is a portfolio project for finding something to watch. It does
        not stream films. This product uses the TMDB API but is not endorsed or
        certified by TMDB.
      </p>
    </footer>
  );
}
