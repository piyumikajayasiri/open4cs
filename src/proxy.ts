import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET || "open4cs-local-dev-session-secret-key-32chars-min";
  return new TextEncoder().encode(secret);
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const sessionCookie = request.cookies.get("session")?.value;
  const nextAuthCookie =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value ||
    request.cookies.get("next-auth.session-token")?.value ||
    request.cookies.get("__Secure-next-auth.session-token")?.value;

  let isLoggedIn = false;
  let userRole: string | null = null;

  if (sessionCookie) {
    try {
      const { payload } = await jwtVerify(sessionCookie, getSecretKey());
      if (payload && payload.userId) {
        isLoggedIn = true;
        userRole = (payload.role as string) || "USER";
      }
    } catch {
      // invalid or expired session token
    }
  }

  // Fallback to NextAuth cookie presence if application session cookie not set
  if (!isLoggedIn && nextAuthCookie) {
    isLoggedIn = true;
  }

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

  // 1. Not logged in -> redirect to login with safe callbackUrl
  if (!isLoggedIn && isProtectedRoute) {
    const loginUrl = new URL("/login", request.url);
    const destination = pathname + search;
    loginUrl.searchParams.set("callbackUrl", destination);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Already logged in and visiting login/register -> redirect to dashboard
  if (isLoggedIn && isAuthPage) {
    if (userRole === "CAGS_ADMIN" || userRole === "ADMIN") {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 3. Logged in as non-admin visiting admin -> redirect to dashboard
  if (isAdminRoute && isLoggedIn && userRole && userRole !== "CAGS_ADMIN" && userRole !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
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
