import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const to = body?.to || process.env.INQUIRY_TO_EMAIL || "intake@alderlegalpartners.com";
  const from = process.env.EMAIL_FROM || "Alder Legal Partners <onboarding@resend.dev>";
  const subject = body?.subject || "Alder Legal Partners — Test Email";
  const text = body?.text || "This is a test email from Alder Legal Partners.";
  const html = body?.html || `<p>This is a test email from <strong>Alder Legal Partners</strong>.</p>`;

  if (!resend) {
    return NextResponse.json(
      { status: "not-configured", message: "RESEND_API_KEY is not set.", preview: { from, to, subject, text, html } },
      { status: 200 }
    );
  }

  try {
    const result = await resend.emails.send({
      from,
      to: [to],
      subject,
      text,
      html,
    });

    return NextResponse.json({ status: "sent", result });
  } catch (error) {
    console.error("Test email error:", error);
    return NextResponse.json({ status: "error", error: String(error) }, { status: 500 });
  }
}
