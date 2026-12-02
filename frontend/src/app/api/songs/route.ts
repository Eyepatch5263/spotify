import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Song } from "@/lib/server/models/music";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authorization = await authorizeRequest(request, { admin: true });
  if (!authorization.userId) return authorization.response;

  try {
    await connectDB();
    return NextResponse.json(await Song.find().sort({ createdAt: -1 }));
  } catch (error) {
    return apiError(error, "Error getting all songs");
  }
}
