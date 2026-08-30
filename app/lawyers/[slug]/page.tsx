import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Avatar, CTAButton } from "@/components/ui";
import { lawyers, practiceAreas, firm } from "@/lib/data";

export function generateStaticParams() {
  return lawyers.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lawyer = lawyers.find((l) => l.slug === slug);
  if (!lawyer) return {};
  return { title: `${lawyer.name} | ${firm.name}` };
}

export default async function LawyerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lawyer = lawyers.find((l) => l.slug === slug);
  if (!lawyer) notFound();

  const areas = practiceAreas.filter((pa) =>
    lawyer.practiceAreaSlugs.includes(pa.slug)
  );

  return (
    <section className="bg-forest-dark text-cream">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start">
          <Avatar initials={lawyer.initials} size="lg" />
          <div>
            <h1 className="text-3xl md:text-4xl">{lawyer.name}</h1>
            <p className="mt-2 text-gold-light">{lawyer.title}</p>
            <p className="mt-1 text-sm text-cream/70">{lawyer.rate}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {areas.map((a) => (
                <span
                  key={a.slug}
                  className="rounded-full border border-cream/20 px-3 py-1 text-xs text-cream/80"
                >
                  {a.name}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-4 text-cream/80">
              {lawyer.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-light">
                  Education
                </h2>
                <ul className="mt-2 space-y-1 text-sm text-cream/75">
                  {lawyer.education.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gold-light">
                  Languages
                </h2>
                <ul className="mt-2 space-y-1 text-sm text-cream/75">
                  {lawyer.languages.map((lang) => (
                    <li key={lang}>{lang}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <CTAButton href="/contact">
                Book a Consultation with {lawyer.name.split(" ")[0]}
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
