import { NextResponse } from "next/server";
import { apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Album, Song } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length > 80) return NextResponse.json({ message: "Search query is too long" }, { status: 400 });
  if (query.length < 2) return NextResponse.json({ query, songs: [], albums: [], artists: [] });

  try {
    await connectDB();
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matcher = new RegExp(escaped, "i");
    const [songs, albums] = await Promise.all([
      Song.find({ $or: [{ title: matcher }, { artist: matcher }] })
        .select("_id title artist imageUrl audioUrl duration albumId createdAt updatedAt")
        .limit(12)
        .lean(),
      Album.find({ $or: [{ title: matcher }, { artist: matcher }] })
        .select("_id title artist imageUrl releaseYear createdAt")
        .sort({ releaseYear: -1, title: 1 })
        .limit(10)
        .lean(),
    ]);
    const artists = [...new Set([...songs, ...albums].map((item) => item.artist).filter((artist) => matcher.test(artist)))].slice(0, 10);
    return NextResponse.json({ query, songs, albums, artists });
  } catch (error) {
    return apiError(error, "Error searching the public music catalog");
  }
}
