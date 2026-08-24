import { NextResponse } from "next/server";
import { addInquiry, readInquiries, updateInquiryStatus, type InquiryType } from "@/lib/inquiry-store";

export async function GET() {
  const inquiries = await readInquiries();
  return NextResponse.json({ inquiries });
}

export async function POST(request: Request) {
  const body = await request.json();
  const action = String(body.action || "").trim();
  const id = String(body.id || "").trim();

  if (id && (action === "approve" || action === "reject" || action === "invoice")) {
    const updated = await updateInquiryStatus(id, action as "approve" | "reject" | "invoice");
    return NextResponse.json({ ok: true, inquiries: updated });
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
  const body = await request.json();
  const id = String(body.id || "").trim();
  const action = String(body.action || "approve").trim();

  if (!id) {
    return NextResponse.json({ error: "Missing inquiry id" }, { status: 400 });
  }

  const updated = await updateInquiryStatus(id, action as "approve" | "reject" | "invoice");
  return NextResponse.json({ ok: true, inquiries: updated });
}
