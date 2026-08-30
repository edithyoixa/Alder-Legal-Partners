import { NextResponse } from "next/server";
import { notifyOfVisit } from "@/lib/visit-notifications";

function isValidPathname(value: unknown): value is string {
  return typeof value === "string" && /^\/[a-zA-Z0-9/_-]{0,500}$/.test(value);
}

export async function POST(request: Request) {
  let body: { pathname?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidPathname(body.pathname)) {
    return NextResponse.json({ error: "Invalid page path." }, { status: 400 });
  }

  try {
    await notifyOfVisit(request, body.pathname);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Visit notification error:", error);
    return NextResponse.json({ error: "Visit notification is unavailable." }, { status: 503 });
  }
}
