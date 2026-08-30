import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isSameOrigin, isValidAdminSession } from "@/lib/admin-auth";
import { readInquiries } from "@/lib/inquiry-store";
import { brandedEmail, escapeHtml } from "@/lib/email-template";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  if (!isValidAdminSession((await cookies()).get("admin-auth")?.value)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  const form = await request.formData();
  const id = String(form.get("id") || "");
  const subject = String(form.get("subject") || "").trim();
  const body = String(form.get("body") || "").trim();
  const inquiry = (await readInquiries()).find((item) => item.id === id);
  const from = process.env.EMAIL_FROM;
  if (!inquiry || !resend || !from || !subject || !body || /[\r\n]/.test(subject) || subject.length > 160 || body.length > 5000) return NextResponse.json({ error: "Unable to send response." }, { status: 400 });
  const result = await resend.emails.send({
    from,
    to: [inquiry.email],
    subject,
    text: body,
    html: brandedEmail(
      "Client response",
      subject,
      `<div style="font-size:16px;line-height:1.7;white-space:pre-wrap;">${escapeHtml(body)}</div>`
    ),
  });
  if (result.error) return NextResponse.json({ error: result.error.message || "Unable to send response." }, { status: 502 });
  return NextResponse.redirect(new URL("/admin/inquiries?sent=1", request.url), 303);
}
