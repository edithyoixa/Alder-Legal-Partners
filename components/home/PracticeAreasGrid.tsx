import Link from "next/link";
import { SectionHeading, LinkArrow } from "@/components/ui";
import { practiceAreas } from "@/lib/data";
import { practiceIcons } from "@/components/icons";

export default function PracticeAreasGrid() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="What We Do" title="Family Law & Other Services" center />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((pa) => {
            const Icon = practiceIcons[pa.icon];
            return (
              <div
                key={pa.slug}
                className="group rounded-xl border border-line p-7 transition-colors hover:border-forest"
              >
                <Icon className="h-8 w-8 text-gold" />
                <h3 className="mt-4 text-xl text-forest-dark">{pa.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{pa.shortDescription}</p>
                <span className="mt-4 inline-block">
                  <LinkArrow href={`/practice-areas/${pa.slug}`}>Learn more</LinkArrow>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
