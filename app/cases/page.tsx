import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { LinkArrow } from "@/components/ui";
import { cases, practiceAreas, firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `Case Results | ${firm.name}`,
};

export default function CasesIndexPage() {
  return (
    <>
      <PageBanner
        eyebrow="Case Victories"
        title="Case Results"
        description="A sample of matters our attorneys have resolved for clients. Details are shared with client consent or in anonymized form."
      />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-6">
          {cases.map((c) => {
            const pa = practiceAreas.find((p) => p.slug === c.practiceAreaSlug);
            return (
              <Link
                key={c.slug}
                href={`/cases/${c.slug}`}
                className="block rounded-xl border border-line bg-paper p-7 transition-colors hover:border-forest"
              >
                {pa && (
                  <p className="text-xs font-semibold uppercase tracking-wide text-gold">
                    {pa.name}
                  </p>
                )}
                <h2 className="mt-2 text-xl text-forest-dark">{c.title}</h2>
                <p className="mt-2 text-sm text-ink-muted line-clamp-2">{c.story}</p>
                <span className="mt-4 inline-block">
                  <LinkArrow href={`/cases/${c.slug}`}>Read the case</LinkArrow>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
