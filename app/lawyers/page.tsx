import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { Avatar } from "@/components/ui";
import { lawyers, firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `Our Team | ${firm.name}`,
};

export default function LawyersIndexPage() {
  return (
    <>
      <PageBanner
        eyebrow="Meet The Team"
        title="Our Attorneys"
        description="Every case at Alder Legal Partners is worked by senior counsel, not handed off to a rotating cast of associates."
      />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lawyers.map((l) => (
            <Link
              key={l.slug}
              href={`/lawyers/${l.slug}`}
              className="flex flex-col items-center rounded-xl border border-line bg-paper p-8 text-center transition-colors hover:border-forest"
            >
              <Avatar initials={l.initials} />
              <h2 className="mt-4 text-lg text-forest-dark">{l.name}</h2>
              <p className="mt-1 text-sm text-ink-muted">{l.title}</p>
              <p className="mt-2 text-xs text-gold">{l.rate}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
