import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/admin-auth";
import { requireSameOrigin } from "@/lib/request-security";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  await clearAdminSession();
  return NextResponse.json({ ok: true });
}
