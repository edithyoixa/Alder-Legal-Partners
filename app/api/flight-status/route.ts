import { NextResponse } from "next/server";

type FlightAwareResponse = {
  flights?: Array<{
    ident: string;
    ident_iata?: string;
    status: string;
    origin?: { code_iata?: string; city?: string };
    destination?: { code_iata?: string; city?: string };
    scheduled_out?: string;
    estimated_in?: string;
    progress_percent?: number;
  }>;
};

export async function GET(request: Request) {
  const ident = new URL(request.url).searchParams.get("ident")?.trim().toUpperCase();
  if (!ident || !/^[A-Z0-9-]{2,10}$/.test(ident)) {
    return NextResponse.json({ error: "Enter a valid flight number or aircraft registration." }, { status: 400 });
  }

  const apiKey = process.env.FLIGHTAWARE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Live flight tracking is being configured. Please contact Aurelia Operations for an update." }, { status: 503 });
  }

  const response = await fetch(`https://aeroapi.flightaware.com/aeroapi/flights/${encodeURIComponent(ident)}`, {
    headers: { "x-apikey": apiKey },
    next: { revalidate: 30 },
  });
  if (!response.ok) {
    return NextResponse.json({ error: "We could not retrieve this flight. Please check the identifier and try again." }, { status: response.status === 404 ? 404 : 502 });
  }

  const data = await response.json() as FlightAwareResponse;
  const flight = data.flights?.[0];
  if (!flight) return NextResponse.json({ error: "No active or scheduled flight was found." }, { status: 404 });

  return NextResponse.json({
    ident: flight.ident_iata ?? flight.ident,
    status: flight.status,
    origin: flight.origin?.city ?? flight.origin?.code_iata ?? "—",
    destination: flight.destination?.city ?? flight.destination?.code_iata ?? "—",
    scheduledDeparture: flight.scheduled_out,
    estimatedArrival: flight.estimated_in,
    progress: flight.progress_percent ?? 0,
  });
}
