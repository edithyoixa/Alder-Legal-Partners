import { NextResponse } from "next/server";
import { Resend } from "resend";
import { firm } from "@/lib/data";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

function buildEmailTemplate({
  name,
  company,
  email,
  phone,
  inquiryType,
  timeline,
  message,
  signerName,
  signatureMethod,
}: {
  name: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  timeline: string;
  message: string;
  signerName: string;
  signatureMethod: string;
}) {
  const requestType = inquiryType === "contract"
    ? "Contract Review / Negotiation"
    : inquiryType === "nda"
      ? "Non-Disclosure Agreement (NDA)"
      : "General Inquiry";

  const signatureLabel = signatureMethod === "electronic"
    ? "Electronic signature preferred"
    : signatureMethod === "docusign"
      ? "DocuSign / Adobe Sign"
      : "Manual wet signature";

  const subject = inquiryType === "contract"
    ? `Contract Review Request – ${name}`
    : inquiryType === "nda"
      ? `NDA Review Request – ${name}`
      : `New Client Inquiry – ${name}`;

  const sections = [
    ["Client Name", name],
    ["Company / Organization", company || "Not provided"],
    ["Email", email],
    ["Phone", phone || "Not provided"],
    ["Request Type", requestType],
    ["Timeline / Urgency", timeline || "Not provided"],
    ["Authorized Signatory", signerName || "Not provided"],
    ["Signature Method", signatureLabel],
    ["Matter Details", message],
  ];

  const text = [
    `${firm.name} Intake Form`,
    "",
    ...sections.map(([label, value]) => `${label}: ${value}`),
    "",
    "Signature Block:",
    "____________________________________________",
    signerName || "Authorized Signatory",
    signatureLabel,
    "",
    "This email was generated from the website contact form.",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f2b2f; line-height: 1.6;">
      <h2 style="margin-bottom: 12px; color: #16382f;">${firm.name} Intake Form</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
        ${sections
          .map(
            ([label, value]) => `
              <tr>
                <td style="padding: 8px 12px; border-bottom: 1px solid #e9e4d6; vertical-align: top; width: 200px; font-weight: 700; color: #16382f;">${label}</td>
                <td style="padding: 8px 12px; border-bottom: 1px solid #e9e4d6; white-space: pre-wrap;">${value}</td>
              </tr>
            `
          )
          .join("")}
      </table>

      <div style="margin-top: 20px; padding: 18px; background: #f5f2ea; border: 1px solid #e9e4d6; border-radius: 10px;">
        <p style="margin: 0 0 10px; font-weight: 700; color: #16382f;">Digital Signature Ready</p>
        <p style="margin: 0 0 12px;">Electronic signatures are acceptable for this request and do not require printing or scanning.</p>
        <div style="height: 56px; border-bottom: 2px solid #16382f; width: 100%; max-width: 420px; margin-top: 8px;"></div>
        <p style="margin-top: 10px; font-size: 12px; color: #4b5c5e;">${signerName || "Authorized Signatory"}</p>
      </div>

      <p style="margin-top: 18px; font-size: 12px; color: #4b5c5e;">This email was generated from the website contact form.</p>
    </div>
  `;

  return { subject, text, html };
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const name = String(formData.get("name") || "").trim();
  const company = String(formData.get("company") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const inquiryType = String(formData.get("inquiryType") || "general").trim();
  const timeline = String(formData.get("timeline") || "").trim();
  const signerName = String(formData.get("signerName") || "").trim();
  const signatureMethod = String(formData.get("signatureMethod") || "electronic").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please complete the required fields before submitting." },
      { status: 400 }
    );
  }

  if (!resend) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Add RESEND_API_KEY and EMAIL_FROM." },
      { status: 500 }
    );
  }

  try {
    const emailTemplate = buildEmailTemplate({
      name,
      company,
      email,
      phone,
      inquiryType,
      timeline,
      message,
      signerName,
      signatureMethod,
    });

    const response = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Alder Legal Partners <onboarding@resend.dev>",
      to: [process.env.INQUIRY_TO_EMAIL || "intake@alderlegalpartners.com"],
      replyTo: email,
      subject: emailTemplate.subject,
      text: emailTemplate.text,
      html: emailTemplate.html,
    });

    if (response.error) {
      throw new Error(response.error.message || "Failed to send email.");
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email error:", error);
    return NextResponse.json(
      { error: "Your message could not be sent right now. Please email intake@alderlegalpartners.com directly." },
      { status: 500 }
    );
  }
}
