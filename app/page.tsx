"use client";

import { FormEvent, useEffect, useState } from "react";

const defaultAircraft = [
  { name: "Light Jet", detail: "Up to 7 passengers · 1,500 nm", tone: "light", imageUrl: null },
  { name: "Midsize Jet", detail: "Up to 9 passengers · 2,800 nm", tone: "mid", imageUrl: null },
  { name: "Heavy Jet", detail: "Up to 14 passengers · 5,500 nm", tone: "heavy", imageUrl: null },
];

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [aircraft, setAircraft] = useState(defaultAircraft);

  useEffect(() => {
    void fetch("/api/aircraft")
      .then((response) => response.ok ? response.json() : [])
      .then((items) => {
        if (items.length) setAircraft(items.map((item: { name: string; category: string; passengers: number; rangeNm: number; imageUrl: string | null }, index: number) => ({
          name: item.name,
          detail: `Up to ${item.passengers} passengers · ${item.rangeNm.toLocaleString()} nm`,
          tone: ["light", "mid", "heavy"][index % 3],
          imageUrl: item.imageUrl,
        })));
      })
      .catch(() => undefined);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/charter-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "We could not send your request.");
      form.reset();
      setStatus("success");
      setMessage("Thank you. An Aurelia flight advisor will be in touch shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not send your request.");
    }
  }

  return (
    <>
      <header>
        <a className="brand" href="#top"><b>A</b><span>AURELIA</span></a>
        <button className="menu-button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? "open" : ""}><a href="#about" onClick={() => setMenuOpen(false)}>About</a><a href="#experience" onClick={() => setMenuOpen(false)}>The Aurelia Way</a><a href="#fleet" onClick={() => setMenuOpen(false)}>Fleet</a><a href="#owners" onClick={() => setMenuOpen(false)}>Owners</a><a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a><a href="/tracker">Flight tracker</a><a href="/partner">Partner with Aurelia</a><a className="button small" href="#request" onClick={() => setMenuOpen(false)}>Request a flight</a></nav>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <p className="eyebrow">Private aviation, elevated</p>
            <h1>Your time belongs to <i>you.</i></h1>
            <p>Fly where you want, when you want. Aurelia creates effortless, exceptional journeys from takeoff to touchdown.</p>
            <a className="button" href="#request">Plan your journey <span>→</span></a>
          </div>
        </section>
        <section className="intro" id="experience">
          <div><p className="eyebrow">The Aurelia way</p><h2>Travel is not the distance between two places. It is how you feel along the way.</h2></div>
          <div><p>From a last-minute departure to a carefully planned escape, every detail is arranged around you. No queues. No compromises. Just the freedom to move through the world on your terms.</p><a className="link" href="#request">Discover private aviation →</a></div>
        </section>
        <section className="about" id="about">
          <div className="about-image" />
          <div className="about-copy"><p className="eyebrow">About Aurelia</p><h2>Quietly exceptional, by design.</h2><p>Aurelia was founded on a simple belief: private aviation should feel personal. Our team combines exacting operational standards with a considered, human approach to every journey.</p><p>From your first call to your final arrival, a dedicated flight advisor is there to make the complex feel effortless.</p><a className="link" href="#request">Speak with an advisor →</a></div>
        </section>
        <section className="services">
          <div><p className="eyebrow">Designed around you</p><h2>One standard.<br /><i>Every journey.</i></h2><p>From spontaneous business travel to once-in-a-lifetime escapes, Aurelia brings the same thoughtful precision to every flight.</p></div>
          <div className="service-list">
            <article><span>01</span><div><h3>On-demand charter</h3><p>Private aircraft, sourced and arranged around your exact itinerary.</p></div></article>
            <article><span>02</span><div><h3>Global concierge</h3><p>Ground transport, exceptional stays, and the details beyond the runway.</p></div></article>
            <article><span>03</span><div><h3>Corporate travel</h3><p>Consistent, discreet access for teams that need to stay ahead.</p></div></article>
          </div>
        </section>
        <section className="fleet" id="fleet">
          <p className="eyebrow">Our fleet</p><h2>Made for the way you move.</h2>
          <div className="cards">{aircraft.map((jet, index) => <article className={`card ${jet.tone}`} key={jet.name}><span>0{index + 1}</span><div className="plane" style={jet.imageUrl ? { backgroundImage: `url(${jet.imageUrl})` } : undefined} /><h3>{jet.name}</h3><p>{jet.detail}</p><a href="#request">Explore →</a></article>)}</div>
        </section>
        <section className="owners" id="owners">
          <div><p className="eyebrow">For aircraft owners</p><h2>Your aircraft,<br /><i>its fullest potential.</i></h2></div>
          <div className="owners-copy"><p>Our aircraft management programme turns ownership into a seamless experience. We protect your asset, manage every operational detail, and unlock charter revenue when you are not flying.</p><div className="owner-benefits"><span>24/7 operations</span><span>Global charter access</span><span>Transparent reporting</span></div><a className="button" href="#request">Talk to our owners team →</a></div>
        </section>
        <section className="destinations" id="destinations">
          <div><p className="eyebrow">Where will you go?</p><h2>The world, <i>within reach.</i></h2><p>More than 5,000 airports. One seamless experience.</p><a className="link" href="#request">Explore destinations →</a></div>
          <div className="map"><span>London</span><span>New York</span><span>Dubai</span><span>Tokyo</span><b>✦</b></div>
        </section>
        <section className="request" id="request">
          <div><p className="eyebrow">Your journey starts here</p><h2>Let us take you <i>there.</i></h2><p>Share your travel plans and an Aurelia flight advisor will prepare your tailored charter options.</p></div>
          <form onSubmit={submit}>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <label>Departure city<input name="departure" required /></label>
            <label>Destination<input name="destination" required /></label>
            <div className="form-row"><label>Departure date<input name="departureAt" type="date" /></label><label>Passengers<input name="passengers" type="number" min="1" max="18" /></label></div>
            <label>Phone number <small>Optional</small><input name="phone" type="tel" autoComplete="tel" /></label>
            <label>Tell us more <small>Optional</small><textarea name="message" rows={3} /></label>
            <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request a flight →"}</button>
            {message && <p className={`form-message ${status}`} role="status">{message}</p>}
          </form>
        </section>
      </main>
      <footer><a className="brand" href="#top"><b>A</b><span>AURELIA</span></a><span>Private aviation, perfected.</span><span>© 2026 Aurelia Jet Charter</span></footer>
    </>
  );
}
