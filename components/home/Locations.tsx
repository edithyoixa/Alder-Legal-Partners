import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { offices } from "@/lib/data";
import { IconPin, IconPhone } from "@/components/icons";

export default function Locations() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading eyebrow="Where We Are" title="Our Offices" center />
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {offices.map((o) => (
          <Link
            key={o.slug}
            href={`/offices/${o.slug}`}
            className="w-72 rounded-xl border border-line bg-paper p-7 text-center transition-colors hover:border-forest"
          >
            <h3 className="text-xl text-forest-dark">{o.city}</h3>
            <p className="mt-3 flex items-start justify-center gap-2 text-sm text-ink-muted">
              <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {o.address1}
                <br />
                {o.address2}
              </span>
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm text-ink-muted">
              <IconPhone className="h-4 w-4 text-gold" />
              {o.phone}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
