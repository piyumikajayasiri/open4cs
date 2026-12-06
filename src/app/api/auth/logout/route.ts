import { NextRequest, NextResponse } from "next/server";

const AUTH_SESSION_COOKIES = [
  "authjs.session-token",
  "__Secure-authjs.session-token",
  "next-auth.session-token",
  "__Secure-next-auth.session-token",
];

export async function POST(request: NextRequest) {
  // Require same-origin requests so a third-party site cannot sign users out
  // by posting to this endpoint.
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ message: "Logout successful." });
  const cookieNames = new Set(["session", "open4cs.return-to", ...AUTH_SESSION_COOKIES]);

  // Auth.js may split a large session cookie into numbered chunks.
  for (const cookie of request.cookies.getAll()) {
    if (
      cookie.name === "session" ||
      AUTH_SESSION_COOKIES.some((name) => cookie.name === name || cookie.name.startsWith(`${name}.`))
    ) {
      cookieNames.add(cookie.name);
    }
  }

  for (const name of cookieNames) {
    response.cookies.set(name, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }

  return response;
}
