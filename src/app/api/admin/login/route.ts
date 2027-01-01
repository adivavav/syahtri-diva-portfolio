import { NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getClientIp,
  getSessionCookieOptions,
  isAdminConfigured,
  isValidSameOrigin,
  recordFailedLogin,
  SESSION_COOKIE_NAME,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isValidSameOrigin(request)) {
    return NextResponse.json(
      { error: "Permintaan lintas domain tidak diizinkan." },
      { status: 403 }
    );
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Akun admin belum dikonfigurasi. Jalankan `npm run admin:setup` di lokal atau isi ADMIN_USERNAME, ADMIN_PASSWORD_HASH, dan ADMIN_SESSION_SECRET di Environment Variables.",
      },
      { status: 503 }
    );
  }

  const ip = getClientIp(request);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu banyak percobaan login gagal. Coba lagi dalam ${Math.ceil(
          limit.retryAfterSeconds / 60
        )} menit.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { username?: unknown; password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!username || !password || username.length > 100 || password.length > 256) {
    recordFailedLogin(ip);
    return NextResponse.json(
      { error: "Username atau password salah." },
      { status: 401 }
    );
  }

  if (!verifyAdminCredentials(username, password)) {
    recordFailedLogin(ip);
    return NextResponse.json(
      { error: "Username atau password salah." },
      { status: 401 }
    );
  }

  clearFailedLogins(ip);
  const token = createSessionToken(username);
  const response = NextResponse.json({
    authenticated: true,
    username,
  });
  response.cookies.set(
    SESSION_COOKIE_NAME,
    token,
    getSessionCookieOptions(request)
  );
  return response;
}
