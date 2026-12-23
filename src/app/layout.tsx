import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sofia-sans";
import "@fontsource-variable/sofia-sans-extra-condensed";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getGenres } from "@/lib/tmdb";

const description =
  "Find something to watch: trending films and series, trailers, cast, and a watchlist that stays on your device.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://cinefy-portfolio.vercel.app",
  ),
  title: { default: "Cinefy: find something to watch", template: "%s | Cinefy" },
  description,
  openGraph: { siteName: "Cinefy", type: "website", description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0f0e13" };

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const genres = await getGenres();
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col antialiased">
        <a
          href="#content"
          className="btn btn-main fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header genres={genres} />
        <main id="content" className="grow overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
