# Cinefy

Find something to watch: trending films and series, trailers, cast, and a watchlist.

**Live:** https://cinefy-portfolio.vercel.app

## Features

- Slideshow of this week's trending titles, a ranked top 10 and upcoming releases
- "Spin the reel": a film strip that stops on a random title
- Instant search (`/` or `Ctrl+K`) with full keyboard control
- Films, series and genres sorted by popularity, rating or date
- Title pages with trailers, cast, budget and similar titles; person pages
- Watchlist saved on the device, no account needed
- Respects the reduced motion setting

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, TMDB API.

## Run locally

Create `.env.local`:

```
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_key
NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
```

```bash
npm install
npm run dev
```

This product uses the TMDB API but is not endorsed or certified by TMDB.
