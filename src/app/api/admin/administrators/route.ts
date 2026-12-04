import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { POST as createUser } from "@/app/api/admin/users/route";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user?.id) return NextResponse.json({ message: "Sign in to continue." }, { status: 401 });
  if (user.role !== "CAGS_ADMIN") return NextResponse.json({ message: "Administrator access required." }, { status: 403 });
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  return createUser(new NextRequest(request.url, {
    method: "POST", headers: request.headers,
    body: JSON.stringify({ ...body, role: "CAGS_ADMIN" }),
  }));
}
