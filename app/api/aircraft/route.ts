import { NextResponse } from "next/server";
import { adminActor, isAdmin } from "@/lib/admin-auth";
import { audit } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requestBody, requestIp, requireSameOrigin } from "@/lib/request-security";

function validAircraft(body: Record<string, unknown>) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const passengers = Number(body.passengers);
  const rangeNm = Number(body.rangeNm);
  if (!name || !category || !Number.isInteger(passengers) || passengers < 1 || !Number.isInteger(rangeNm) || rangeNm < 1) return null;
  return { name, category, passengers, rangeNm, imageUrl: typeof body.imageUrl === "string" ? body.imageUrl.trim() || null : null, active: Boolean(body.active) };
}

export async function GET() {
  const aircraft = await prisma.aircraft.findMany({ where: { active: true }, orderBy: { createdAt: "asc" } });
  return NextResponse.json(aircraft);
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const body = await requestBody(request);
  const aircraft = body ? validAircraft(body) : null;
  if (!aircraft) return NextResponse.json({ error: "Enter valid aircraft details." }, { status: 400 });
  const record = await prisma.aircraft.create({ data: aircraft });
  await audit((await adminActor()) ?? "admin", "created", "aircraft", record.id, requestIp(request));
  return NextResponse.json(record, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const body = await requestBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (typeof body.id !== "string") return NextResponse.json({ error: "Missing aircraft ID." }, { status: 400 });
  const aircraft = validAircraft(body);
  if (!aircraft) return NextResponse.json({ error: "Enter valid aircraft details." }, { status: 400 });
  const record = await prisma.aircraft.update({ where: { id: body.id }, data: aircraft });
  await audit((await adminActor()) ?? "admin", "updated", "aircraft", record.id, requestIp(request));
  return NextResponse.json(record);
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing aircraft ID." }, { status: 400 });
  await prisma.aircraft.delete({ where: { id } });
  await audit((await adminActor()) ?? "admin", "deleted", "aircraft", id, requestIp(request));
  return new NextResponse(null, { status: 204 });
}
