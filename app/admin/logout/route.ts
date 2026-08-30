import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.set({
    name: "admin-auth",
    value: "",
    path: "/",
    maxAge: 0,
  });
  return response;
}
