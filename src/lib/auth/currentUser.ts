import { cookies } from "next/headers";

import { verifySessionToken } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import { auth } from "@/auth";

export async function getCurrentUser(req?: Request) {
  // Prefer the active Auth.js session. A stale legacy `session` cookie from a
  // previous account must not override the account that just signed in.
  try {
    const nextAuthSession = await auth();

    if (nextAuthSession?.user?.email) {
      await connectToDatabase();
      const user = await User.findOne({
        email: nextAuthSession.user.email.toLowerCase(),
      });

      if (user && user.isActive !== false && user.status !== "SUSPENDED") {
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          category: user.category,
          role: (user.role === "ADMIN" ? "CAGS_ADMIN" : user.role) as "USER" | "CAGS_ADMIN",
        };
      }
    }
  } catch {
    // Continue to the legacy app session if Auth.js has no usable session.
  }

  // 2. Fall back to the legacy application session token cookie.
  try {
    let sessionToken: string | undefined;
    try {
      const cookieStore = await cookies();
      sessionToken = cookieStore.get("session")?.value;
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

    if (sessionToken) {
      const session = await verifySessionToken(sessionToken);

      if (session) {
        await connectToDatabase();
        const user = await User.findById(session.userId);

        if (user && user.isActive !== false && user.status !== "SUSPENDED") {
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            category: user.category,
            role: (user.role === "ADMIN" ? "CAGS_ADMIN" : user.role) as "USER" | "CAGS_ADMIN",
          };
        }
      }
    }
  } catch {
    // Session token retrieval failed or cookieStore unavailable
  }

  return null;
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
