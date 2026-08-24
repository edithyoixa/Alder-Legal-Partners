import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import { CTAButton } from "@/components/ui";
import { blogPosts, practiceAreas, firm } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | ${firm.name}` };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const pa = practiceAreas.find((p) => p.slug === post.practiceAreaSlug);

  return (
    <>
      <PageBanner eyebrow={pa?.name ?? "Blog"} title={post.title} />
      <article className="mx-auto max-w-2xl px-6 py-16">
        <time
          dateTime={post.date}
          className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
        >
          {new Date(post.date).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <div className="mt-6 space-y-5 text-ink">
          {post.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-14 rounded-xl bg-forest p-8 text-center text-cream">
          <h3 className="text-xl">Have a Question About Your Situation?</h3>
          <p className="mt-2 text-cream/75">
            Every case is different &mdash; let&apos;s talk about yours.
          </p>
          <div className="mt-6">
            <CTAButton href="/contact">Book a Consultation</CTAButton>
          </div>
        </div>
      </article>
    </>
  );
}
