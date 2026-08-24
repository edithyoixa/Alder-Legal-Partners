import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { CTAButton } from "@/components/ui";
import { firm } from "@/lib/data";

export const metadata: Metadata = {
  title: `Admin Login | ${firm.name}`,
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }> | { error?: string };
}) {
  const params = searchParams ? await searchParams : {};

  return (
    <>
      <PageBanner
        eyebrow="Admin Access"
        title="Sign in to the firm console"
        description="Enter your administrator credentials to manage the site and firm content."
      />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-[2rem] border border-line bg-paper p-10 shadow-sm shadow-forest/10">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Admin Login</p>
            <h2 className="mt-3 text-3xl font-semibold text-forest-dark">Firm control access</h2>
            <p className="mt-4 text-sm text-ink-muted">
              Use the secure login to reach the administrative control center for Alder Legal Partners.
            </p>
          </div>

          {params.error === "1" && (
            <div className="mb-6 rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Invalid credentials. Please try again.
            </div>
          )}

          <form action="/api/admin/login" method="post" className="space-y-6">
            <div>
              <label htmlFor="username" className="text-sm font-medium text-ink">
                Username
              </label>
              <input
                id="username"
                name="username"
                required
                className="mt-3 w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-forest"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-medium text-ink">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="mt-3 w-full rounded-2xl border border-line bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-forest"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light"
              >
                Sign In
              </button>
              <Link href="/" className="text-sm text-forest hover:text-gold">
                Back to site
              </Link>
            </div>
          </form>

          <div className="mt-10 rounded-3xl bg-forest-dark/5 p-6 text-sm text-ink-muted">
            <p className="font-semibold text-forest-dark">Demo credentials</p>
            <p className="mt-2">Username: <span className="font-semibold">admin</span></p>
            <p>Password: <span className="font-semibold">lawfirm</span></p>
          </div>
        </div>
      </section>
    </>
  );
}
