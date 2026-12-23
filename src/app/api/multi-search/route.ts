import { type NextRequest, NextResponse } from "next/server";
import { search } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  if (q.length < 2) return NextResponse.json({ results: [] });
  return NextResponse.json({ results: (await search(q)).slice(0, 8) });
}
