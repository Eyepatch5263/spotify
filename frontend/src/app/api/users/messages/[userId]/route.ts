import { NextResponse } from "next/server";
import { authorizeRequest, apiError } from "@/lib/server/auth";
import { connectDB } from "@/lib/server/db";
import { Message } from "@/lib/server/models/message";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ userId: string }> };

export async function GET(request: Request, { params }: RouteContext) {
  const authorization = await authorizeRequest(request);
  if (!authorization.userId) return authorization.response;
  const { userId } = await params;
  if (!userId) return NextResponse.json({ message: "User id is required" }, { status: 400 });

  try {
    await connectDB();
    const messages = await Message.find({
      $or: [
        { senderId: authorization.userId, receiverId: userId },
        { senderId: userId, receiverId: authorization.userId },
      ],
    }).sort({ createdAt: 1 });
    return NextResponse.json(messages);
  } catch (error) {
    return apiError(error, "Error getting messages");
  }
}
