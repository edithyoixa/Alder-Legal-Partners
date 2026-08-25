import { NextResponse } from "next/server";
import { addInquiry, readInquiries, updateInquiryStatus, type InquiryType } from "@/lib/inquiry-store";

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

export async function GET() {
  const inquiries = await readInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await readRequestBody(request);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const action = String(body.action || "").trim();
  const id = String(body.id || "").trim();

  if (id && isInquiryAction(action)) {
    const updated = await updateInquiryStatus(id, action);
    return NextResponse.json({ ok: true, inquiries: updated });
  }

  if (id) {
    return NextResponse.json({ error: "Invalid inquiry action" }, { status: 400 });
  }

  const inquiryType = (String(body.inquiryType || "general").trim() as InquiryType) || "general";

  const entry = {
    name: String(body.name || "").trim(),
    company: String(body.company || "").trim(),
    email: String(body.email || "").trim(),
    phone: String(body.phone || "").trim(),
    inquiryType,
    timeline: String(body.timeline || "").trim(),
    signerName: String(body.signerName || "").trim(),
    signatureMethod: String(body.signatureMethod || "electronic").trim(),
    message: String(body.message || "").trim(),
  };

  if (!entry.name || !entry.email || !entry.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const created = await addInquiry(entry);
  return NextResponse.json({ ok: true, inquiry: created });
}

export async function PATCH(request: Request) {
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
