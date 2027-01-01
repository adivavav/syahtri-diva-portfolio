import crypto from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "diva_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitEntry {
  attempts: number;
  resetAt: number;
}

const loginRateLimit = new Map<string, RateLimitEntry>();

export interface AdminSessionPayload {
  u: string;
  iat: number;
  exp: number;
  jti: string;
}

export function isAdminConfigured(): boolean {
  const user = process.env.ADMIN_USERNAME?.trim() ?? "";
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET?.trim() ?? "";
  return (
    user.length >= 3 &&
    (hash.startsWith("scrypt:") || hash.startsWith("scrypt$")) &&
    secret.length >= 32
  );
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a, "utf8").digest();
  const digestB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const sep = storedHash.startsWith("scrypt:") ? ":" : "$";
  const parts = storedHash.split(sep);
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex || expectedHex.length !== 128) {
    return false;
  }
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  if (!isAdminConfigured()) return false;
  const expectedUser = process.env.ADMIN_USERNAME!.trim();
  const expectedHash = process.env.ADMIN_PASSWORD_HASH!.trim();

  // Always compute both checks to avoid timing leaks on username existence
  const userMatch = timingSafeStringEqual(username.trim(), expectedUser);
  const passMatch = verifyPasswordScrypt(password, expectedHash);
  return userMatch && passMatch;
}

function signSessionPayload(encodedPayload: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(username: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    u: username,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    jti: crypto.randomBytes(12).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signSessionPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !isAdminConfigured()) return null;
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return null;

  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return null;

  const expectedSig = signSessionPayload(encoded);
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!parsed.u || typeof parsed.exp !== "number" || parsed.exp <= now) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}

export function getSessionCookieOptions(request?: Request) {
  const isHttps = request
    ? request.url.startsWith("https://") ||
      request.headers.get("x-forwarded-proto") === "https"
    : process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttps,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = loginRateLimit.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginRateLimit.delete(ip);
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.attempts >= MAX_LOGIN_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const entry = loginRateLimit.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginRateLimit.set(ip, {
      attempts: 1,
      resetAt: now + LOCKOUT_WINDOW_MS,
    });
    return;
  }
  entry.attempts += 1;
}

export function clearFailedLogins(ip: string): void {
  loginRateLimit.delete(ip);
}

// Verify Origin/Referer host matches request Host to prevent cross-site mutations
export function isValidSameOrigin(request: Request): boolean {
  const host = request.headers.get("host");
  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  return false;
}
