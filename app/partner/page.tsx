"use client";

import { FormEvent, useState } from "react";

export default function PartnerPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;

    try {
      const response = await fetch("/api/partner-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "We could not send your enquiry.");
      form.reset();
      setStatus("success");
      setMessage("Thank you. Our partnerships team will contact you shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not send your enquiry.");
    }
  }

  return (
    <>
      <header className="partner-header">
        <a className="brand" href="/"><b>A</b><span>AURELIA</span></a>
        <nav><a href="/#experience">The Aurelia Way</a><a href="/#fleet">Fleet</a><a href="/#owners">Owners</a><a href="/#request">Request a flight</a><a className="button small" href="#partner-form">Partner with Aurelia</a></nav>
      </header>
      <main>
        <section className="partner-hero">
          <div><p className="eyebrow">Partner with Aurelia</p><h1>Build the future of private aviation <i>with us.</i></h1><p>We partner with ambitious investors, aircraft owners, and operators to create enduring value in a changing world of flight.</p><a className="button" href="#partner-form">Start a conversation →</a></div>
        </section>
        <section className="partner-intro">
          <p className="eyebrow">A different altitude</p><h2>Aurelia brings disciplined operations, intelligent demand, and a distinctly elevated guest experience together.</h2>
        </section>
        <section className="partner-pillars">
          <article><span>01</span><h3>Built to scale</h3><p>A capital-light platform designed to grow with a curated global operator network.</p></article>
          <article><span>02</span><h3>Demand with intent</h3><p>A relationship-led model focused on repeat, high-value private aviation clients.</p></article>
          <article><span>03</span><h3>Operational rigor</h3><p>Safety, transparency, and an uncompromising approach to service in every decision.</p></article>
        </section>
        <section className="partner-form-section" id="partner-form">
          <div><p className="eyebrow">Begin the conversation</p><h2>Let&apos;s create<br /><i>what&apos;s next.</i></h2><p>Share a few details about your interest. Our partnerships team will respond with the right next step.</p><a className="link" href="/#request">Looking to charter a flight? →</a></div>
          <form onSubmit={submit}>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Organization<input name="organization" autoComplete="organization" required /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
            <div className="form-row"><label>Phone <small>Optional</small><input name="phone" type="tel" autoComplete="tel" /></label><label>Area of interest<select name="interest" defaultValue="" required><option value="" disabled>Select one</option><option>Investment</option><option>Aircraft ownership</option><option>Charter partnership</option><option>Strategic partnership</option></select></label></div>
            <label>Investment range <small>Optional</small><select name="investment" defaultValue=""><option value="">Select range</option><option>Under $250,000</option><option>$250,000–$1 million</option><option>$1–$5 million</option><option>$5 million+</option></select></label>
            <label>Tell us more <small>Optional</small><textarea name="message" rows={4} /></label>
            <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit enquiry →"}</button>
            {message && <p className={`form-message ${status}`} role="status">{message}</p>}
          </form>
        </section>
      </main>
      <footer><a className="brand" href="/"><b>A</b><span>AURELIA</span></a><span>Private aviation, perfected.</span><span>© 2026 Aurelia Jet Charter</span></footer>
    </>
  );
}
