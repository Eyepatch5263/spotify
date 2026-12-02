import { createClerkClient } from "@clerk/backend";
import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { User } from "@/lib/server/models/user";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const authorization = await authorizeRequest(request);
  if (!authorization.userId) return authorization.response;

  try {
    await connectDB();
    const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY! });
    const profile = await clerk.users.getUser(authorization.userId);
    const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ")
      || profile.username
      || "Listener";
    await User.findOneAndUpdate(
      { clerkId: authorization.userId },
      {
        $setOnInsert: {
          clerkId: authorization.userId,
          fullName,
          imageUrl: profile.imageUrl || "",
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    return NextResponse.json({ success: true, message: "User profile is ready" });
  } catch (error) {
    return apiError(error, "Error in auth callback");
  }
}
