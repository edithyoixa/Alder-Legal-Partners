import { InquiryStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { adminActor, isAdmin } from "@/lib/admin-auth";
import { audit } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requestBody, requestIp, requireSameOrigin } from "@/lib/request-security";

function isInquiryStatus(value: unknown): value is InquiryStatus {
  return typeof value === "string" && Object.values(InquiryStatus).includes(value as InquiryStatus);
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const body = await requestBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (typeof body.id !== "string" || !isInquiryStatus(body.status) || !["charter", "partner"].includes(String(body.type))) {
    return NextResponse.json({ error: "Invalid inquiry update." }, { status: 400 });
  }
  const record = body.type === "charter"
    ? await prisma.charterRequest.update({ where: { id: body.id }, data: { status: body.status } })
    : await prisma.partnerInquiry.update({ where: { id: body.id }, data: { status: body.status } });
  await audit((await adminActor()) ?? "admin", "updated-status", body.type === "charter" ? "charter-request" : "partner-inquiry", record.id, requestIp(request));
  return NextResponse.json(record);
}
