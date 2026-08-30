import { NextResponse } from "next/server";
import {
  createAdminSession,
  isAdminConfigured,
  isSameOrigin,
  isValidAdminCredential,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const form = await request.formData();
  const username = typeof form.get("username") === "string" ? String(form.get("username")).trim() : "";
  const password = typeof form.get("password") === "string" ? String(form.get("password")) : "";

  if (!isAdminConfigured()) {
    return NextResponse.redirect(new URL("/admin/login?error=config", request.url));
  }

  if (isValidAdminCredential(username, password)) {
    const session = createAdminSession();
    const response = NextResponse.redirect(new URL("/admin", request.url));
    response.cookies.set({
      name: "admin-auth",
      value: session.value,
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: session.expiresAt - Math.floor(Date.now() / 1000),
    });
    return response;
  }

  return NextResponse.redirect(new URL("/admin/login?error=1", request.url));
}
