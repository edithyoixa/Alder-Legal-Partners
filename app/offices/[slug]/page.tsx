import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import { CTAButton } from "@/components/ui";
import { IconPin, IconPhone } from "@/components/icons";
import { offices, firm } from "@/lib/data";

export function generateStaticParams() {
  return offices.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const office = offices.find((o) => o.slug === slug);
  if (!office) return {};
  return { title: `${office.city} Office | ${firm.name}` };
}

export default async function OfficePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const office = offices.find((o) => o.slug === slug);
  if (!office) notFound();

  return (
    <>
      <PageBanner eyebrow="Office" title={`${office.city} Office`} />
      <section className="mx-auto max-w-2xl px-6 py-16">
        <div className="rounded-xl border border-line bg-paper p-8">
          <ul className="space-y-4 text-ink">
            <li className="flex items-start gap-3">
              <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span>
                {office.address1}
                <br />
                {office.address2}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <IconPhone className="h-5 w-5 text-gold" />
              <a href={office.phoneHref} className="hover:text-forest">
                {office.phone}
              </a>
            </li>
            <li className="text-sm text-ink-muted">Hours: {office.hours}</li>
          </ul>
        </div>

        <div className="mt-10 text-center">
          <CTAButton href="/contact">
            Book a Consultation at Our {office.city} Office
          </CTAButton>
        </div>
      </section>
    </>
  );
}
