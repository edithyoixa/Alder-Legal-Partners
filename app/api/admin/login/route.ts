import { NextResponse } from "next/server";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "lawfirm";

export async function POST(request: Request) {
  const form = await request.formData();
  const username = form.get("username");
  const password = form.get("password");

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const response = NextResponse.redirect(new URL("/admin", request.url));
    response.cookies.set({
      name: "admin-auth",
      value: "1",
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24,
    });
    return response;
  }

  return NextResponse.redirect(new URL("/admin/login?error=1", request.url));
}
