import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { User } from "@/lib/server/models/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authorization = await authorizeRequest(request);
  if (!authorization.userId) return authorization.response;

  try {
    await connectDB();
    const users = await User.find({ clerkId: { $ne: authorization.userId } });
    return NextResponse.json(users);
  } catch (error) {
    return apiError(error, "Error getting all users");
  }
}
