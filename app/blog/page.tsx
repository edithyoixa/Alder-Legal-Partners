import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { LinkArrow } from "@/components/ui";
import { blogPosts, practiceAreas, firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `Blog | ${firm.name}`,
};

export default function BlogIndexPage() {
  return (
    <>
      <PageBanner
        eyebrow="Insights"
        title="Blog"
        description="Practical, plain-language writing from our attorneys on family, employment, and civil law topics."
      />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-6">
          {blogPosts.map((post) => {
            const pa = practiceAreas.find((p) => p.slug === post.practiceAreaSlug);
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block rounded-xl border border-line bg-paper p-7 transition-colors hover:border-forest"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                  {pa && (
                    <span className="font-semibold uppercase tracking-wide text-gold">
                      {pa.name}
                    </span>
                  )}
                  <span>&middot;</span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h2 className="mt-2 text-xl text-forest-dark">{post.title}</h2>
                <p className="mt-2 text-sm text-ink-muted">{post.excerpt}</p>
                <span className="mt-4 inline-block">
                  <LinkArrow href={`/blog/${post.slug}`}>Read the post</LinkArrow>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
