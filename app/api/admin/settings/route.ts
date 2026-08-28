import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { phoneHref, readFirmSettings, writeFirmSettings } from "@/lib/firm-settings";

export async function GET() {
  const settings = await readFirmSettings();
  return NextResponse.json({ ...settings, phoneHref: phoneHref(settings.phone) });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  if (!cookieStore.get("admin-auth")?.value) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const phone = String(formData.get("phone") || "").trim();
  const digits = phone.replace(/[^\d]/g, "");

  if (digits.length < 7) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }

  try {
    await writeFirmSettings({ phone });
  } catch (error) {
    console.error("Firm settings save error:", error);
  }

  return NextResponse.redirect(new URL("/admin?updated=phone", request.url));
}
