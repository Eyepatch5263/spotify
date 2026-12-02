import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Album, Song } from "@/lib/server/models/music";
import { User } from "@/lib/server/models/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authorization = await authorizeRequest(request, { admin: true });
  if (!authorization.userId) return authorization.response;

  try {
    await connectDB();
    const [totalSongs, totalUsers, totalAlbums, uniqueArtist] = await Promise.all([
      Song.countDocuments(),
      User.countDocuments(),
      Album.countDocuments(),
      Song.aggregate([
        { $unionWith: { coll: "albums", pipeline: [] } },
        { $group: { _id: "$artist" } },
        { $count: "count" },
      ]),
    ]);
    return NextResponse.json({
      totalSongs,
      totalUsers,
      totalAlbums,
      totalArtist: uniqueArtist[0]?.count || 0,
    });
  } catch (error) {
    return apiError(error, "Error getting stats");
  }
}
