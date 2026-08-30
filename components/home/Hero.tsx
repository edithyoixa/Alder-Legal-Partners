import { CTAButton } from "@/components/ui";
import { firm } from "@/lib/data";

export default function Hero() {
  return (
    <section className="bg-forest-dark text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold-light uppercase">
            {firm.tagline}
          </p>
          <h1 className="text-4xl leading-tight md:text-5xl">
            Award-winning family, employment &amp; civil litigation lawyers
          </h1>
          <p className="mt-6 max-w-md text-cream/75">
            You are our family, and we treat every case that way &mdash; with
            your long-term interests in mind as we negotiate, settle, or
            litigate on your behalf. Serving clients across the Pacific
            Northwest in English, French, Hindi, Portuguese, and more.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="/contact">Book a Consultation</CTAButton>
            <CTAButton href="/practice-areas/family-law" variant="outline">
              Explore Practice Areas
            </CTAButton>
          </div>
        </div>
        <div className="rounded-2xl border border-cream/15 bg-forest p-8">
          <h2 className="text-xl text-cream">
            Litigation lawyers focused on family, employment, estates, immigration &amp; civil disputes
          </h2>
          <p className="mt-4 text-sm text-cream/70">
            Decades of combined experience, recognized by regional legal
            associations and business press alike. Our lawyers collaborate
            and strategize together on every complex file.
          </p>
        </div>
      </div>
    </section>
  );
}
