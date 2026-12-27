import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const secret = process.env.PORTFOLIO_ADMIN_PASSWORD?.trim();
const cookieName = "portfolio-admin";
const lifetime = 8 * 60 * 60;

function matches(actual: string, expected: string) {
  const a = Buffer.from(actual);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function signature(expiry: string) {
  return createHmac("sha256", secret!).update("admin-session:" + expiry).digest("base64url");
}

export async function isAdmin() {
  if (!secret) return false;
  const value = (await cookies()).get(cookieName)?.value;
  if (!value) return false;
  const [expiry, mac] = value.split(".");
  return Boolean(mac && Number(expiry) > Date.now() && matches(mac, signature(expiry)));
}

export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!host || !origin || req.headers.get("sec-fetch-site") === "cross-site") return false;
  // Next can normalize the loopback address in req.url. The Host header keeps the browser's actual origin.
  return origin === `https://${host}` ||
    (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) && origin === `http://${host}`);
}

export async function signIn(password: unknown) {
  if (!secret || typeof password !== "string" || !matches(password, secret)) return false;
  const expiry = String(Date.now() + lifetime * 1000);
  (await cookies()).set(cookieName, expiry + "." + signature(expiry), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/admin",
    maxAge: lifetime,
  });
  return true;
}

export async function signOut() {
  (await cookies()).set(cookieName, "", { maxAge: 0, path: "/api/admin" });
}
