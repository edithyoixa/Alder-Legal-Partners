import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { LinkArrow } from "@/components/ui";
import { practiceAreas, firm } from "@/lib/data";
import { practiceIcons } from "@/components/icons";

export const metadata: Metadata = {
  title: `Practice Areas | ${firm.name}`,
};

export default function PracticeAreasIndexPage() {
  return (
    <>
      <PageBanner
        eyebrow="What We Do"
        title="Practice Areas"
        description="From family law to civil litigation, our attorneys focus on a handful of practice areas so we can go deep, not wide."
      />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((pa) => {
            const Icon = practiceIcons[pa.icon];
            return (
              <Link
                key={pa.slug}
                href={`/practice-areas/${pa.slug}`}
                className="rounded-xl border border-line bg-paper p-7 transition-colors hover:border-forest"
              >
                <Icon className="h-8 w-8 text-gold" />
                <h2 className="mt-4 text-xl text-forest-dark">{pa.name}</h2>
                <p className="mt-2 text-sm text-ink-muted">{pa.shortDescription}</p>
                <span className="mt-4 inline-block">
                  <LinkArrow href={`/practice-areas/${pa.slug}`}>Learn more</LinkArrow>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
