import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Album } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ albumId: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { albumId } = await params;
  if (!mongoose.isValidObjectId(albumId)) {
    return NextResponse.json({ message: "Album not found" }, { status: 404 });
  }

  try {
    await connectDB();
    const album = await Album.findById(albumId).populate("songs");
    if (!album) return NextResponse.json({ message: "Album not found" }, { status: 404 });
    return NextResponse.json(album);
  } catch (error) {
    return apiError(error, "Error getting album by id");
  }
}
