import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Album, Song } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(request: Request, { params }: RouteContext) {
  const authorization = await authorizeRequest(request, { admin: true });
  if (!authorization.userId) return authorization.response;
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Song not found" }, { status: 404 });
  }

  try {
    await connectDB();
    const song = await Song.findById(id);
    if (!song) return NextResponse.json({ message: "Song not found" }, { status: 404 });
    if (song.albumId) {
      await Album.findByIdAndUpdate(song.albumId, { $pull: { songs: song._id } });
    }
    await Song.findByIdAndDelete(id);
    return NextResponse.json({ message: "Song deleted successfully" });
  } catch (error) {
    return apiError(error, "Error deleting song");
  }
}
