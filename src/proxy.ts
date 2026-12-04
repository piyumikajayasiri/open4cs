import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken } from "@/lib/auth/session";

type RouteIdentity = { userId: string; role: string | null };

async function getRouteIdentity(request: NextRequest): Promise<RouteIdentity | null> {
  // The custom session is retained for older API clients, but it must always
  // be a valid signed token. Never trust cookie presence by itself.
  const appSession = request.cookies.get("session")?.value;
  if (appSession) {
    const payload = await verifySessionToken(appSession);
    if (payload) return { userId: payload.userId, role: payload.role };
  }

  // Auth.js credentials sessions are encrypted JWTs. getToken decrypts and
  // validates them using AUTH_SECRET/NEXTAUTH_SECRET before accepting them.
  try {
    const token = await getToken({ req: request });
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
    // Missing or invalid Auth.js credentials are treated as unauthenticated.
  }

  return null;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const identity = await getRouteIdentity(request);

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isAdminRoute = pathname.startsWith("/admin");
  const isProtectedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/evaluations") ||
    pathname.startsWith("/evaluate") ||
    pathname.startsWith("/history") ||
    pathname.startsWith("/compare") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/reports") ||
    isAdminRoute;

  if (!identity && isProtectedRoute) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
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
export { proxy as middleware };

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
