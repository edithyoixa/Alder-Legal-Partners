"use client";

import { useState } from "react";

const inquiryTypes = [
  { value: "general", label: "General Inquiry" },
  { value: "contract", label: "Contract Review / Negotiation" },
  { value: "nda", label: "Non-Disclosure Agreement (NDA)" },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    setPending(false);

    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      setError(payload.error || "Something went wrong while sending your message.");
      return;
    }

    form.reset();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-line bg-paper p-8 text-center">
        <h2 className="text-xl text-forest-dark">Thank you for reaching out</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Your request has been received and routed to the firm&apos;s intake team for review.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5 rounded-xl border border-line bg-paper p-8" onSubmit={handleSubmit}>
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          />
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-medium text-ink">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          />
        </div>
      </div>

      <div>
        <label htmlFor="inquiryType" className="text-sm font-medium text-ink">
          Request Type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          defaultValue="general"
          className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
        >
          {inquiryTypes.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="timeline" className="text-sm font-medium text-ink">
          Timeline / Urgency
        </label>
        <input
          id="timeline"
          name="timeline"
          placeholder="e.g. Need review within 2 weeks"
          className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="signerName" className="text-sm font-medium text-ink">
            Authorized Signatory
          </label>
          <input
            id="signerName"
            name="signerName"
            placeholder="Full name of approver"
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          />
        </div>
        <div>
          <label htmlFor="signatureMethod" className="text-sm font-medium text-ink">
            Signature Method
          </label>
          <select
            id="signatureMethod"
            name="signatureMethod"
            defaultValue="electronic"
            className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
          >
            <option value="electronic">Electronic signature preferred</option>
            <option value="docusign">DocuSign / Adobe Sign</option>
            <option value="manual">Manual wet signature</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Matter Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Please summarize the agreement, key issues, or the questions you would like us to address."
          className="mt-1.5 w-full rounded-lg border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-forest"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-forest px-6 py-3 text-sm font-medium text-cream hover:bg-forest-light disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Sending..." : "Send Request"}
      </button>
      <p className="text-xs leading-5 text-ink-muted">
        Do not send confidential information through this form. Submitting it does not create an attorney-client relationship.
      </p>
    </form>
  );
}
