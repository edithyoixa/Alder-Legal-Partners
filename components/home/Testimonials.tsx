import { SectionHeading, CTAButton } from "@/components/ui";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Client Stories" title="What Our Clients Are Saying" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-xl border border-line p-7 text-sm text-ink"
            >
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CTAButton href="/about" variant="ghost">
            Read More Testimonials
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
