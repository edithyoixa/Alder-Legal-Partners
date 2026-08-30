import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { readInquiries, updateInquiryStatus } from "@/lib/inquiry-store";
import { isSameOrigin, isValidAdminSession } from "@/lib/admin-auth";

type InquiryAction = "approve" | "reject" | "invoice";

async function readRequestBody(request: Request): Promise<Record<string, unknown>> {
  if (request.headers.get("content-type")?.includes("application/json")) {
    const body = await request.json();
    return body && typeof body === "object" ? body as Record<string, unknown> : {};
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

function isInquiryAction(action: string): action is InquiryAction {
  return action === "approve" || action === "reject" || action === "invoice";
}

async function isAuthorized() {
  return isValidAdminSession((await cookies()).get("admin-auth")?.value);
}

export async function GET() {
  if (!await isAuthorized()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = await readInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  if (!await isAuthorized()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  let body: Record<string, unknown>;

  try {
    body = await readRequestBody(request);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const action = String(body.action || "").trim();
  const id = String(body.id || "").trim();

  if (!id || !isInquiryAction(action)) {
    return NextResponse.json({ error: "Invalid inquiry action" }, { status: 400 });
  }

  await updateInquiryStatus(id, action);
  return NextResponse.redirect(new URL("/admin/inquiries", request.url), 303);
}

export async function PATCH(request: Request) {
  if (!await isAuthorized()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  let body: Record<string, unknown>;

  try {
    body = await readRequestBody(request);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const id = String(body.id || "").trim();
  const action = String(body.action || "approve").trim();

  if (!id) {
    return NextResponse.json({ error: "Missing inquiry id" }, { status: 400 });
  }

  if (!isInquiryAction(action)) {
    return NextResponse.json({ error: "Invalid inquiry action" }, { status: 400 });
  }

  const updated = await updateInquiryStatus(id, action);
  return NextResponse.json({ ok: true, inquiries: updated });
}
