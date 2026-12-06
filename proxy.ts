import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken } from "@/lib/auth/session";

const RETURN_TO_COOKIE = "open4cs.return-to";
type RouteIdentity = { userId: string; role: string | null };

async function getRouteIdentity(request: NextRequest): Promise<RouteIdentity | null> {
  // Prefer Auth.js credentials so an old legacy cookie cannot override the
  // account that most recently signed in.
  try {
    const token = await getToken({
      req: request,
      secureCookie: request.nextUrl.protocol === "https:",
    });
    const userId = typeof token?.userId === "string"
      ? token.userId
      : typeof token?.sub === "string"
        ? token.sub
        : null;

    if (userId) {
      return {
        userId,
        role: typeof token?.role === "string" ? token.role : null,
      };
    }
  } catch {
    // Continue to the signed legacy session for older app clients.
  }

  const appSession = request.cookies.get("session")?.value;
  if (!appSession) return null;

  const payload = await verifySessionToken(appSession);
  return payload ? { userId: payload.userId, role: payload.role } : null;
}

function isProtectedRoute(pathname: string) {
  return [
    "/dashboard",
    "/evaluations",
    "/evaluate",
    "/history",
    "/compare",
    "/settings",
    "/reports",
    "/admin",
  ].some((root) => pathname === root || pathname.startsWith(`${root}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const identity = await getRouteIdentity(request);
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  if (!identity && isProtectedRoute(pathname)) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.set(RETURN_TO_COOKIE, `${pathname}${search}`, {
      httpOnly: true,
      secure: request.nextUrl.protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: 5 * 60,
    });
    return response;
  }

  if (identity && isAuthPage) {
    return NextResponse.redirect(
      new URL(
        identity.role === "CAGS_ADMIN" || identity.role === "ADMIN"
          ? "/admin/dashboard"
          : "/dashboard",
        request.url,
      ),
    );
  }

  if (
    isAdminRoute &&
    identity &&
    identity.role !== "CAGS_ADMIN" &&
    identity.role !== "ADMIN"
  ) {
    return NextResponse.redirect(new URL("/dashboard?error=admin_required", request.url));
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: [
    "/login",
    "/register",
    "/dashboard/:path*",
    "/evaluations/:path*",
    "/evaluate/:path*",
    "/history/:path*",
    "/compare/:path*",
    "/settings/:path*",
    "/reports/:path*",
    "/admin/:path*",
  ],
};
