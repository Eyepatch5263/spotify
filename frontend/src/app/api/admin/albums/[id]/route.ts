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
    return NextResponse.json({ message: "Album not found" }, { status: 404 });
  }

  try {
    await connectDB();
    const album = await Album.findById(id);
    if (!album) return NextResponse.json({ message: "Album not found" }, { status: 404 });
    await Song.deleteMany({ albumId: id });
    await Album.findByIdAndDelete(id);
    return NextResponse.json({ message: "Album deleted successfully" });
  } catch (error) {
    return apiError(error, "Error deleting album");
  }
}
