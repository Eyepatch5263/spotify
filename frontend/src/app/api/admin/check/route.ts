import { NextResponse } from "next/server";
import { authorizeRequest } from "@/lib/server/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authorization = await authorizeRequest(request, { admin: true });
  if (!authorization.userId) return authorization.response;
  return NextResponse.json({ admin: true });
}
