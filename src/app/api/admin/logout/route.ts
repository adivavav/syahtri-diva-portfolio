import { NextResponse } from "next/server";
import {
  getSessionCookieOptions,
  isValidSameOrigin,
  SESSION_COOKIE_NAME,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isValidSameOrigin(request)) {
    return NextResponse.json(
      { error: "Permintaan lintas domain tidak diizinkan." },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    ...getSessionCookieOptions(request),
    maxAge: 0,
  });
  return response;
}
