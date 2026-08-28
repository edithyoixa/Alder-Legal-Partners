import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { CTAButton, LinkArrow, SectionHeading } from "@/components/ui";
import { cases, blogPosts, practiceAreas, lawyers, firm } from "@/lib/data";
import { readFirmSettings } from "@/lib/firm-settings";

export function generateStaticParams() {
  return practiceAreas.map((pa) => ({ slug: pa.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pa = practiceAreas.find((p) => p.slug === slug);
  if (!pa) return {};
  return { title: `${pa.heroTitle} | ${firm.name}` };
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const settings = await readFirmSettings();
  const pa = practiceAreas.find((p) => p.slug === slug);
  if (!pa) notFound();

  const teamForArea = lawyers.filter((l) => l.practiceAreaSlugs.includes(pa.slug));
  const relatedCases = cases.filter((c) => c.practiceAreaSlug === pa.slug);
  const relatedPosts = blogPosts.filter((p) => p.practiceAreaSlug === pa.slug);

  return (
    <>
      <PageBanner eyebrow="Practice Area" title={pa.heroTitle} />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-lg text-ink">{pa.intro}</p>

        <div className="mt-6 rounded-xl border border-line bg-paper p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg text-forest-dark">Meet Our Law Team</h2>
            <LinkArrow href="/lawyers">View Attorneys</LinkArrow>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {pa.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl text-forest-dark">{s.heading}</h2>
              <p className="mt-3 text-ink-muted">{s.body}</p>
            </div>
          ))}
        </div>

        {teamForArea.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl text-forest-dark">{pa.name} Attorneys</h2>
            <ul className="mt-4 space-y-2">
              {teamForArea.map((l) => (
                <li key={l.slug}>
                  <LinkArrow href={`/lawyers/${l.slug}`}>{l.name}</LinkArrow>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedCases.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Case Results" title={`Recent ${pa.name} Cases`} />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedCases.map((c) => (
                <Link
                  key={c.slug}
                  href={`/cases/${c.slug}`}
                  className="rounded-xl border border-line bg-paper p-5 transition-colors hover:border-forest"
                >
                  <h3 className="text-lg text-forest-dark">{c.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted line-clamp-3">{c.story}</p>
                  <div className="mt-4 text-sm font-medium text-forest hover:text-gold">
                    Read the case →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedPosts.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Insights" title={`Related ${pa.name} Articles`} />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-xl border border-line bg-paper p-5 transition-colors hover:border-forest"
                >
                  <h3 className="text-lg text-forest-dark">{post.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 text-sm font-medium text-forest hover:text-gold">
                    Read the post →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 rounded-xl bg-forest p-8 text-center text-cream">
          <h3 className="text-xl">
            Get Experienced Legal Advice from a {pa.name} Attorney
          </h3>
          <p className="mt-2 text-cream/75">
            Schedule a consultation with our team for guidance today.
          </p>
          <div className="mt-6">
            <CTAButton href="/contact">
              Call {settings.phone} or Contact Us
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
