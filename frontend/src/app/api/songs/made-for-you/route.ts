import { NextResponse } from "next/server";
import { apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Song } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const songs = await Song.aggregate([
      { $sample: { size: 4 } },
      { $project: { _id: 1, title: 1, artist: 1, imageUrl: 1, audioUrl: 1, duration: 1, albumId: 1, createdAt: 1, updatedAt: 1 } },
    ]);
    return NextResponse.json(songs);
  } catch (error) {
    return apiError(error, "Error getting made-for-you songs");
  }
}
