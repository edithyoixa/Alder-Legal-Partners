import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit, requestBody, requireSameOrigin, text, validEmail } from "@/lib/request-security";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  const rateLimitError = rateLimit(request, "charter-request", 5, 60_000);
  if (rateLimitError) return rateLimitError;
  const body = await requestBody(request);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const name = text(body, "name", 120);
  const email = text(body, "email", 254);
  const departure = text(body, "departure", 120);
  const destination = text(body, "destination", 120);

  if (!name || !validEmail(email) || !departure || !destination) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  const departureAtValue = text(body, "departureAt", 30);
  const departureAt = departureAtValue ? new Date(departureAtValue) : null;
  if (departureAt && Number.isNaN(departureAt.getTime())) {
    return NextResponse.json({ error: "Please enter a valid departure date." }, { status: 400 });
  }

  const passengersValue = text(body, "passengers", 3);
  const passengers = passengersValue ? Number(passengersValue) : null;
  if (passengers !== null && (!Number.isInteger(passengers) || passengers < 1 || passengers > 18)) {
    return NextResponse.json({ error: "Passenger count must be between 1 and 18." }, { status: 400 });
  }

  await prisma.charterRequest.create({
    data: {
      name,
      email,
      departure,
      destination,
      phone: text(body, "phone", 40) || null,
      departureAt,
      passengers,
      message: text(body, "message", 2_000) || null,
    },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
