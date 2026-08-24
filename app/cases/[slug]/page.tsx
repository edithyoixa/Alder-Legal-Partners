import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import { CTAButton } from "@/components/ui";
import { cases, practiceAreas, firm } from "@/lib/data";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((c) => c.slug === slug);
  if (!c) return {};
  return { title: `${c.title} | ${firm.name}` };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = cases.find((c) => c.slug === slug);
  if (!c) notFound();

  const pa = practiceAreas.find((p) => p.slug === c.practiceAreaSlug);

  return (
    <>
      <PageBanner eyebrow={pa?.name ?? "Case Result"} title={c.title} />
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-2xl text-forest-dark">The Story</h2>
        <p className="mt-3 text-ink-muted">{c.story}</p>

        <h2 className="mt-10 text-2xl text-forest-dark">The Result</h2>
        <p className="mt-3 text-ink-muted">{c.result}</p>

        <div className="mt-14 rounded-xl bg-forest p-8 text-center text-cream">
          <h3 className="text-xl">Tell Us About Your Case</h3>
          <p className="mt-2 text-cream/75">
            Every case is different. Let&apos;s talk about yours.
          </p>
          <div className="mt-6">
            <CTAButton href="/contact">Contact Us</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
