import { NextResponse } from "next/server";
import { Resend } from "resend";
import { firm } from "@/lib/data";
import { addInquiry } from "@/lib/inquiry-store";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]!
  ));
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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
                <td style="padding: 8px 12px; border-bottom: 1px solid #e9e4d6; white-space: pre-wrap;">${escapeHtml(value)}</td>
              </tr>
            `
          )
          .join("")}
      </table>

      <div style="margin-top: 20px; padding: 18px; background: #f5f2ea; border: 1px solid #e9e4d6; border-radius: 10px;">
        <p style="margin: 0 0 10px; font-weight: 700; color: #16382f;">Digital Signature Ready</p>
        <p style="margin: 0 0 12px;">Electronic signatures are acceptable for this request and do not require printing or scanning.</p>
        <div style="height: 56px; border-bottom: 2px solid #16382f; width: 100%; max-width: 420px; margin-top: 8px;"></div>
        <p style="margin-top: 10px; font-size: 12px; color: #4b5c5e;">${escapeHtml(signerName || "Authorized Signatory")}</p>
      </div>

      <p style="margin-top: 18px; font-size: 12px; color: #4b5c5e;">This email was generated from the website contact form.</p>
    </div>
  `;

  return { subject, text, html };
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const field = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = field("name");
  const company = field("company");
  const phone = field("phone");
  const email = field("email");
  const inquiryType = field("inquiryType") || "general";
  const timeline = field("timeline");
  const signerName = field("signerName");
  const signatureMethod = field("signatureMethod") || "electronic";
  const message = field("message");

  if (
    !name ||
    !email ||
    !message ||
    field("website") ||
    !isValidEmail(email) ||
    /[\r\n]/.test(name) ||
    name.length > 120 ||
    company.length > 160 ||
    phone.length > 40 ||
    timeline.length > 160 ||
    signerName.length > 120 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Please complete the required fields before submitting." },
      { status: 400 }
    );
  }

  const from = process.env.EMAIL_FROM;
  const to = process.env.INQUIRY_TO_EMAIL;
  if (!resend || !from || !to) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Contact the firm directly." },
      { status: 500 }
    );
  }

  try {
    await addInquiry({
      name, company, email, phone, inquiryType: inquiryType === "contract" || inquiryType === "nda" ? inquiryType : "general",
      timeline, signerName, signatureMethod, message,
    });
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
      from,
      to: [to],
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
