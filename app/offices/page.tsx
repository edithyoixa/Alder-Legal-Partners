import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { IconPin, IconPhone } from "@/components/icons";
import { offices, firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `Office Locations | ${firm.name}`,
};

export default function OfficesIndexPage() {
  return (
    <>
      <PageBanner eyebrow="Locations" title="Our Offices" />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {offices.map((o) => (
            <Link
              key={o.slug}
              href={`/offices/${o.slug}`}
              className="rounded-xl border border-line bg-paper p-7 transition-colors hover:border-forest"
            >
              <h2 className="text-xl text-forest-dark">{o.city}</h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-ink-muted">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {o.address1}
                  <br />
                  {o.address2}
                </span>
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
                <IconPhone className="h-4 w-4 text-gold" />
                {o.phone}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
