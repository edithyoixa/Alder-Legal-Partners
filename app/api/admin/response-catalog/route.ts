import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isSameOrigin, isValidAdminSession } from "@/lib/admin-auth";
import { saveResponseTemplate, type ResponseTemplate } from "@/lib/response-catalog";

export async function POST(request: Request) {
  if (!isValidAdminSession((await cookies()).get("admin-auth")?.value)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  const form = await request.formData();
  const id = String(form.get("id") || "");
  const name = String(form.get("name") || "").trim();
  const inquiryType = String(form.get("inquiryType") || "");
  const subject = String(form.get("subject") || "").trim();
  const body = String(form.get("body") || "").trim();
  if (!id || !name || !subject || !body || !["general", "contract", "nda"].includes(inquiryType) || subject.length > 160 || body.length > 5000) return NextResponse.json({ error: "Invalid template." }, { status: 400 });
  await saveResponseTemplate({ id, name, inquiryType: inquiryType as ResponseTemplate["inquiryType"], subject, body });
  return NextResponse.redirect(new URL("/admin/responses?updated=1", request.url), 303);
}
