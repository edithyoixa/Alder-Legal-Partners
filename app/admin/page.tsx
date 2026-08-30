import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { CTAButton, SectionHeading } from "@/components/ui";
import { blogPosts, cases, lawyers, offices, practiceAreas, firm } from "@/lib/data";
import { readFirmSettings } from "@/lib/firm-settings";
import { isValidAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: `Admin | ${firm.name}`,
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ updated?: string }> }) {
  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get("admin-auth")?.value)) {
    redirect("/admin/login");
  }

  const settings = await readFirmSettings();
  const params = await searchParams;

  return (
    <>
      <PageBanner
        eyebrow="Admin Dashboard"
        title="Firm operations and site content control"
        description="The central admin console for managing the law firm’s public profile, practice area content, attorney pages, and featured work."
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] border border-line bg-paper p-10 shadow-sm shadow-forest/5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold">Control Center</p>
                <h2 className="mt-3 text-3xl font-semibold text-forest-dark">Alder Legal Partners admin</h2>
                <p className="mt-4 max-w-2xl text-sm text-ink-muted">
                  Manage the site’s content ecosystem from one elevated dashboard. Review key site metrics, inspect content, and navigate quickly to the live pages.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <CTAButton href="/" variant="outline">View public site</CTAButton>
                <CTAButton href="/contact">Contact page</CTAButton>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Practice Areas", value: practiceAreas.length },
                { label: "Attorneys", value: lawyers.length },
                { label: "Cases", value: cases.length },
                { label: "Blog posts", value: blogPosts.length },
              ].map((metric) => (
                <div key={metric.label} className="rounded-3xl bg-forest-dark/5 p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/60">{metric.label}</p>
                  <p className="mt-4 text-4xl font-semibold text-forest-dark">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-line bg-paper p-8 shadow-sm shadow-forest/5">
              <SectionHeading eyebrow="Current configuration" title="Firm identity" />
              <div className="mt-6 space-y-4 text-sm text-ink">
                <div className="rounded-3xl bg-cream/80 p-4">
                  <p className="text-sm font-semibold text-forest-dark">Firm name</p>
                  <p className="mt-2 text-base text-forest-dark">{firm.name}</p>
                </div>
                <div className="rounded-3xl bg-cream/80 p-4">
                  <p className="text-sm font-semibold text-forest-dark">Primary tagline</p>
                  <p className="mt-2 text-base text-forest-dark">{firm.tagline}</p>
                </div>
                <form action="/api/admin/settings" method="post" className="rounded-3xl bg-cream/80 p-4">
                  <label htmlFor="firm-phone" className="text-sm font-semibold text-forest-dark">Firm phone</label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input id="firm-phone" name="phone" type="tel" defaultValue={settings.phone} required className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2 text-base text-forest-dark outline-none focus:border-forest" />
                    <button type="submit" className="rounded-full bg-forest px-5 py-2 text-sm font-medium text-cream hover:bg-forest-light">Save phone</button>
                  </div>
                  {params.updated === "phone" && <p className="mt-2 text-sm text-forest">Phone number updated.</p>}
                </form>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-cream/80 p-4">
                    <p className="text-sm font-semibold text-forest-dark">Offices</p>
                    <p className="mt-2 text-base text-forest-dark">{offices.length}</p>
                  </div>
                  <div className="rounded-3xl bg-cream/80 p-4">
                    <p className="text-sm font-semibold text-forest-dark">Live pages</p>
                    <p className="mt-2 text-base text-forest-dark">{practiceAreas.length + lawyers.length + cases.length + blogPosts.length + offices.length}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-line bg-paper p-8 shadow-sm shadow-forest/5">
              <SectionHeading eyebrow="Quick actions" title="Control tasks" />
              <div className="mt-6 grid gap-4">
                {[
                  { label: "Review inquiries and approvals", href: "/admin/inquiries" },
                  { label: "Edit response catalog", href: "/admin/responses" },
                  { label: "View practice area content", href: "/practice-areas" },
                  { label: "View attorney profiles", href: "/lawyers" },
                  { label: "View case studies", href: "/cases" },
                  { label: "View blog insights", href: "/blog" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-3xl border border-line bg-cream/90 p-5 text-sm text-forest-dark transition hover:border-forest hover:bg-cream"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-line bg-paper p-8 shadow-sm shadow-forest/5">
            <SectionHeading eyebrow="Content controller" title="Live site content" />
            <div className="mt-8 grid gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-line bg-cream p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/70">Practice Areas</p>
                  <ul className="mt-4 space-y-3 text-sm text-ink">
                    {practiceAreas.map((pa) => (
                      <li key={pa.slug} className="rounded-2xl bg-paper p-3">
                        <p className="font-semibold text-forest-dark">{pa.name}</p>
                        <p className="text-xs text-ink-muted line-clamp-2">{pa.shortDescription}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-line bg-cream p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/70">Attorneys</p>
                  <ul className="mt-4 space-y-3 text-sm text-ink">
                    {lawyers.map((lawyer) => (
                      <li key={lawyer.slug} className="rounded-2xl bg-paper p-3">
                        <p className="font-semibold text-forest-dark">{lawyer.name}</p>
                        <p className="text-xs text-ink-muted">{lawyer.title}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-line bg-cream p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/70">Featured Cases</p>
                  <ul className="mt-4 space-y-3 text-sm text-ink">
                    {cases.map((c) => (
                      <li key={c.slug} className="rounded-2xl bg-paper p-3">
                        <p className="font-semibold text-forest-dark">{c.title}</p>
                        <p className="text-xs text-ink-muted line-clamp-2">{c.result}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-line bg-cream p-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/70">Latest Articles</p>
                  <ul className="mt-4 space-y-3 text-sm text-ink">
                    {blogPosts.map((post) => (
                      <li key={post.slug} className="rounded-2xl bg-paper p-3">
                        <p className="font-semibold text-forest-dark">{post.title}</p>
                        <p className="text-xs text-ink-muted">{new Date(post.date).toLocaleDateString()}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-line bg-paper p-8 shadow-sm shadow-forest/5">
            <SectionHeading eyebrow="Operations" title="Admin briefing" />
            <div className="mt-8 space-y-5 text-sm text-ink">
              <div className="rounded-3xl bg-cream/90 p-5">
                <p className="font-semibold text-forest-dark">Site source</p>
                <p className="mt-2 text-ink-muted">
                  Current content is driven from the project data source in <code className="rounded bg-paper px-1 py-0.5 text-xs">/lib/data.ts</code>. Edit it through the source repository until a managed CMS is connected.
                </p>
              </div>
              <div className="rounded-3xl bg-cream/90 p-5">
                <p className="font-semibold text-forest-dark">Next improvement</p>
                <p className="mt-2 text-ink-muted">
                  Connect a managed CMS before enabling content editing and publishing controls in this console.
                </p>
              </div>
              <div className="rounded-3xl bg-cream/90 p-5">
                <p className="font-semibold text-forest-dark">Navigation</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link href="/practice-areas" className="text-forest hover:text-gold">
                      View Practice Areas
                    </Link>
                  </li>
                  <li>
                    <Link href="/lawyers" className="text-forest hover:text-gold">
                      View Attorneys
                    </Link>
                  </li>
                  <li>
                    <Link href="/cases" className="text-forest hover:text-gold">
                      View Cases
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="text-forest hover:text-gold">
                      View Blog
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
