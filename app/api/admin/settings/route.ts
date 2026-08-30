import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { phoneHref, readFirmSettings, writeFirmSettings } from "@/lib/firm-settings";
import { isSameOrigin, isValidAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const settings = await readFirmSettings();
  return NextResponse.json({ ...settings, phoneHref: phoneHref(settings.phone) });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get("admin-auth")?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }

  const formData = await request.formData();
  const phone = String(formData.get("phone") || "").trim();
  const digits = phone.replace(/[^\d]/g, "");

  if (digits.length < 7) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }

  await writeFirmSettings({ phone });

  return NextResponse.redirect(new URL("/admin?updated=phone", request.url));
}
