import "server-only";

import { createClerkClient, verifyToken } from "@clerk/backend";
import { NextResponse } from "next/server";

export type AuthorizationResult =
  | { userId: string; response?: never }
  | { userId: null; response: NextResponse };

const unauthorized = () =>
  NextResponse.json({ message: "Unauthorized access" }, { status: 401 });

const forbidden = () =>
  NextResponse.json({ message: "You must be an admin" }, { status: 403 });

export async function authorizeRequest(
  request: Request,
  options: { admin?: boolean } = {},
): Promise<AuthorizationResult> {
  const secretKey = process.env.CLERK_SECRET_KEY;
  const token = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!secretKey || !token) return { userId: null, response: unauthorized() };

  let userId: string;
  try {
    const authorizedParties = (process.env.CLIENT_URL || "http://localhost:3000")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean);
    const claims = await verifyToken(token, { secretKey, authorizedParties });
    if (typeof claims.sub !== "string" || !claims.sub) {
      return { userId: null, response: unauthorized() };
    }
    userId = claims.sub;
  } catch {
    return { userId: null, response: unauthorized() };
  }

  if (!options.admin) return { userId };

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) return { userId: null, response: forbidden() };

  try {
    const clerk = createClerkClient({ secretKey });
    const user = await clerk.users.getUser(userId);
    const primaryEmail = user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId,
    )?.emailAddress;
    if (!primaryEmail || primaryEmail.toLowerCase() !== adminEmail) {
      return { userId: null, response: forbidden() };
    }
    return { userId };
  } catch (error) {
    console.error("Unable to verify admin identity", error);
    return {
      userId: null,
      response: NextResponse.json(
        { message: "Unable to verify admin permissions" },
        { status: 500 },
      ),
    };
  }
}

export function apiError(error: unknown, context: string) {
  console.error(context, error);
  return NextResponse.json(
    { message: "Internal Server Error" },
    { status: 500 },
  );
}
