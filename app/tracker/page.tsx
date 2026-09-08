"use client";

import { FormEvent, useState } from "react";

type Flight = { ident: string; status: string; origin: string; destination: string; scheduledDeparture?: string; estimatedArrival?: string; progress: number };

export default function TrackerPage() {
  const [flight, setFlight] = useState<Flight | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function track(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ident = String(new FormData(event.currentTarget).get("ident") ?? "");
    setLoading(true); setError(""); setFlight(null);
    try {
      const response = await fetch(`/api/flight-status?ident=${encodeURIComponent(ident)}`);
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      setFlight(body);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to retrieve flight status.");
    } finally { setLoading(false); }
  }

  return <><header className="partner-header"><a className="brand" href="/"><b>A</b><span>AURELIA</span></a><nav><a href="/#fleet">Fleet</a><a href="/#owners">Owners</a><a href="/partner">Partner with Aurelia</a><a className="button small" href="/#request">Request a flight</a></nav></header><main><section className="tracker-hero"><div><p className="eyebrow">Aurelia flight tracker</p><h1>Every detail,<br /><i>in view.</i></h1><p>Track a scheduled charter by flight number or aircraft registration, wherever it is in the world.</p><form onSubmit={track} className="tracker-form"><input name="ident" placeholder="Flight number or registration" aria-label="Flight number or aircraft registration" required /><button className="button" disabled={loading}>{loading ? "Tracking…" : "Track flight →"}</button></form>{error && <p className="tracker-error">{error}</p>}</div></section>{flight && <section className="flight-result"><p className="eyebrow">Live flight status</p><div className="flight-title"><h2>{flight.ident}</h2><span>{flight.status}</span></div><div className="flight-route"><div><small>Departure</small><b>{flight.origin}</b>{flight.scheduledDeparture && <span>{new Date(flight.scheduledDeparture).toLocaleString()}</span>}</div><div className="flight-line"><i style={{ width: `${Math.min(100, Math.max(0, flight.progress))}%` }} /><b>✦</b></div><div><small>Arrival</small><b>{flight.destination}</b>{flight.estimatedArrival && <span>{new Date(flight.estimatedArrival).toLocaleString()}</span>}</div></div></section>}<section className="tracker-note"><p className="eyebrow">Flight support</p><h2>Need a hand?</h2><p>Your Aurelia flight advisor remains available throughout your journey for any change of plan, ground arrangement, or in-flight request.</p><a className="link" href="/#request">Contact flight support →</a></section></main><footer><a className="brand" href="/"><b>A</b><span>AURELIA</span></a><span>Private aviation, perfected.</span><span>© 2026 Aurelia Jet Charter</span></footer></>;
}
