import Link from "next/link";
import { SectionHeading, Avatar, CTAButton } from "@/components/ui";
import { lawyers } from "@/lib/data";

export default function TeamGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Meet the Team" title="Our Litigation Lawyers" center />
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {lawyers.map((l) => (
          <Link
            key={l.slug}
            href={`/lawyers/${l.slug}`}
            className="flex flex-col items-center rounded-xl border border-line bg-paper p-8 text-center transition-colors hover:border-forest"
          >
            <Avatar initials={l.initials} />
            <h3 className="mt-4 text-lg text-forest-dark">{l.name}</h3>
            <p className="mt-1 text-sm text-ink-muted">{l.title}</p>
            <p className="mt-2 text-xs text-gold">{l.rate}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <CTAButton href="/lawyers" variant="ghost">
          View All Attorneys
        </CTAButton>
      </div>
    </section>
  );
}
