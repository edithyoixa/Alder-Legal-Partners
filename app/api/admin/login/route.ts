import { NextResponse } from "next/server";
import { setAdminSession, validateCredentials } from "@/lib/admin-auth";
import { rateLimit, requestBody, requireSameOrigin, text } from "@/lib/request-security";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const rateLimitError = rateLimit(request, "admin-login", 5, 15 * 60_000);
  if (rateLimitError) return rateLimitError;
  const body = await requestBody(request);
  const username = body ? text(body, "username", 120) : "";
  const password = body ? text(body, "password", 1_024) : "";
  if (!username || !password || !validateCredentials(username, password)) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }
  await setAdminSession(username);
  return NextResponse.json({ ok: true });
}
