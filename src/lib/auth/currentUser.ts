import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";

import { verifySessionToken } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

type CurrentUser = {
  id: string;
  name: string;
  email: string;
  category: string;
  role: "USER" | "CAGS_ADMIN";
};

function toCurrentUser(user: {
  _id: { toString(): string };
  name: string;
  email: string;
  category: string;
  role: string;
}): CurrentUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    category: user.category,
    role: user.role === "ADMIN" ? "CAGS_ADMIN" : user.role as "USER" | "CAGS_ADMIN",
  };
}

function isActiveUser<T extends { isActive?: boolean; status?: string }>(user: T | null): user is T {
  return Boolean(user && user.isActive !== false && user.status !== "SUSPENDED");
}

async function getAuthJsUser(req?: Request): Promise<{ hasToken: boolean; user: CurrentUser | null }> {
  const cookieStore = await cookies();
  const cookieHeader = req?.headers.get("cookie") || cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");

  const baseUrl = process.env.AUTH_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
  const tokenRequest = req ?? new Request(new URL("/api/auth/me", baseUrl), {
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
  });
  const secureCookie = new URL(tokenRequest.url).protocol === "https:";
  const token = await getToken({
    req: tokenRequest,
    secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || process.env.SESSION_SECRET,
    secureCookie,
  });

  const userId = typeof token?.userId === "string"
    ? token.userId
    : typeof token?.sub === "string"
      ? token.sub
      : null;
  const email = typeof token?.email === "string" ? token.email.toLowerCase() : null;
  if (!userId && !email) return { hasToken: false, user: null };

  try {
    await connectToDatabase();
    const user = userId
      ? await User.findById(userId)
      : await User.findOne({ email });

    // A valid Auth.js session takes precedence over any legacy cookie. If its
    // account is unavailable, fail closed instead of loading another account.
    return { hasToken: true, user: isActiveUser(user) ? toCurrentUser(user) : null };
  } catch {
    // The token still identifies the current account. Do not fall through to
    // a possibly stale legacy cookie if its database lookup fails.
    return { hasToken: true, user: null };
  }
}

async function getLegacyUser(req?: Request): Promise<CurrentUser | null> {
  let sessionToken: string | undefined;

  try {
    sessionToken = (await cookies()).get("session")?.value;
  } catch {
    sessionToken = undefined;
  }

  if (!sessionToken && req) {
    sessionToken = req.headers
      .get("cookie")
      ?.split(";")
      .map((cookie) => cookie.trim())
      .find((cookie) => cookie.startsWith("session="))
      ?.slice("session=".length);
  }

  if (!sessionToken) return null;

  const session = await verifySessionToken(sessionToken);
  if (!session) return null;

  await connectToDatabase();
  const user = await User.findById(session.userId);
  return isActiveUser(user) ? toCurrentUser(user) : null;
}

export async function getCurrentUser(req?: Request) {
  try {
    const authJsResult = await getAuthJsUser(req);
    if (authJsResult.hasToken) return authJsResult.user;
  } catch {
    // Fall back only when there is no usable Auth.js session.
  }

  try {
    return await getLegacyUser(req);
  } catch {
    return null;
  }
}

/** Resolve either supported signed session format to the app's stable identity shape. */
export async function getCurrentSession(req?: Request) {
  const user = await getCurrentUser(req);
  return user ? { userId: user.id, role: user.role } : null;
}

export async function getCurrentAdmin() {
  const user = await getCurrentUser();

  if (!user || user.role !== "CAGS_ADMIN") {
    return null;
  }

  return user;
}
