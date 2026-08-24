import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import { SectionHeading, CTAButton } from "@/components/ui";
import { benefits, testimonials, firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `About Us | ${firm.name}`,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title={`About ${firm.name}`}
        description="A boutique litigation firm built around direct access to senior counsel and honest, upfront advice."
      />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-2xl text-forest-dark">Our Story</h2>
        <p className="mt-4 text-ink-muted">
          {firm.name} was founded on a simple idea: clients going through the
          hardest moments of their lives deserve direct access to experienced
          counsel, not a rotating cast of junior associates. We kept the firm
          intentionally focused &mdash; a handful of practice areas, worked
          by lawyers who collaborate closely on every complex file.
        </p>
        <p className="mt-4 text-ink-muted">
          Today we represent individuals and families across the Pacific
          Northwest in family law, employment law, immigration, estate
          litigation, and civil disputes.
        </p>

        <div className="mt-14">
          <SectionHeading eyebrow="Our Difference" title="What Sets Us Apart" />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li
                key={b}
                className="rounded-lg border border-line bg-paper p-5 text-sm text-ink"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Client Stories" title="Testimonials" />
          <div className="mt-6 space-y-4">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-lg border border-line bg-paper p-6 text-sm text-ink"
              >
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {t.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-xl bg-forest p-8 text-center text-cream">
          <h3 className="text-xl">Ready to Talk About Your Situation?</h3>
          <div className="mt-6">
            <CTAButton href="/contact">Book a Consultation</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
