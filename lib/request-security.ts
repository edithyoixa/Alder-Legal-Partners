import { NextResponse } from "next/server";

type RateLimitEntry = { count: number; resetAt: number };
const requests = new Map<string, RateLimitEntry>();

export function requestIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export function requireSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return null;
  const allowedOrigin = process.env.APP_URL;
  if (allowedOrigin && origin === allowedOrigin) return null;
  if (process.env.NODE_ENV !== "production" && origin.startsWith("http://localhost:")) return null;
  return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
}

export function rateLimit(request: Request, scope: string, limit: number, windowMs: number) {
  const now = Date.now();
  const key = `${scope}:${requestIp(request)}`;
  const entry = requests.get(key);
  if (!entry || entry.resetAt <= now) {
    requests.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  if (entry.count >= limit) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, {
      status: 429,
      headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) },
    });
  }
  entry.count += 1;
  return null;
}

export async function requestBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export function text(body: Record<string, unknown>, key: string, maxLength: number) {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}
