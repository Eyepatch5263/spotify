import { NextResponse } from "next/server";
import { apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Album } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json(await Album.find());
  } catch (error) {
    return apiError(error, "Error getting all albums");
  }
}
