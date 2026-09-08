import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit, requestBody, requireSameOrigin, text, validEmail } from "@/lib/request-security";

const interests = new Set(["Investment", "Aircraft ownership", "Charter partnership", "Strategic partnership"]);

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const rateLimitError = rateLimit(request, "partner-inquiry", 5, 60_000);
  if (rateLimitError) return rateLimitError;
  const body = await requestBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const name = text(body, "name", 120);
  const organization = text(body, "organization", 160);
  const email = text(body, "email", 254);
  const interest = text(body, "interest", 60);

  if (!name || !organization || !validEmail(email) || !interests.has(interest)) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  await prisma.partnerInquiry.create({
    data: {
      name,
      organization,
      email,
      interest,
      phone: text(body, "phone", 40) || null,
      investment: text(body, "investment", 60) || null,
      message: text(body, "message", 2_000) || null,
    },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
