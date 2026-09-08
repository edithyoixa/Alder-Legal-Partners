import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const [aircraft, charterRequests, partnerInquiries] = await Promise.all([
    prisma.aircraft.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.charterRequest.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.partnerInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
  ]);
  return NextResponse.json({ aircraft, charterRequests, partnerInquiries });
}
