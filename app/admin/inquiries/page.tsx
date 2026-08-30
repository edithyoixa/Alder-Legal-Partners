import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { readInquiries } from "@/lib/inquiry-store";
import { isValidAdminSession } from "@/lib/admin-auth";
import { personalize, readResponseTemplates } from "@/lib/response-catalog";

export default async function AdminInquiriesPage() {
  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get("admin-auth")?.value)) {
    redirect("/admin/login");
  }

  const inquiries = await readInquiries();
  const templates = await readResponseTemplates();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Admin</p>
          <h1 className="mt-2 text-3xl font-semibold text-forest-dark">Client inquiries & billing approvals</h1>
        </div>
        <div className="flex gap-3"><Link href="/admin/responses" className="rounded-full bg-forest px-4 py-2 text-sm text-cream">Response catalog</Link><Link href="/admin" className="rounded-full border border-line px-4 py-2 text-sm text-forest-dark hover:border-forest">
          Back to dashboard
        </Link></div>
      </div>

      <div className="grid gap-6">
        {inquiries.length === 0 && (
          <div className="rounded-[2rem] border border-line bg-paper p-8 text-sm text-ink-muted shadow-sm">
            No client inquiries are stored in this environment.
          </div>
        )}
        {inquiries.map((inquiry) => (
          <div key={inquiry.id} className="rounded-[2rem] border border-line bg-paper p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-forest-dark/60">{inquiry.inquiryType}</p>
                <h2 className="mt-2 text-2xl font-semibold text-forest-dark">{inquiry.name}</h2>
                <p className="mt-1 text-sm text-ink-muted">{inquiry.company || "Individual client"} • {inquiry.email}</p>
              </div>
              <div className="rounded-full border border-forest/20 bg-forest-dark/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-forest-dark">
                {inquiry.status}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Billing model</p>
                <p className="mt-2 font-medium text-forest-dark">{inquiry.billingModel}</p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Suggested fee</p>
                <p className="mt-2 font-medium text-forest-dark">{inquiry.suggestedFee}</p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Timeline</p>
                <p className="mt-2 font-medium text-forest-dark">{inquiry.timeline || "Not provided"}</p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-forest-dark/60">Signature</p>
                <p className="mt-2 font-medium text-forest-dark">{inquiry.signatureMethod}</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-cream p-4 text-sm text-ink">
              <p className="font-semibold text-forest-dark">Matter details</p>
              <p className="mt-2 whitespace-pre-line">{inquiry.message}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <form action="/api/inquiries" method="post" className="hidden">
                <input type="hidden" name="id" value={inquiry.id} />
              </form>
              <a href={`mailto:${inquiry.email}`} className="rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-cream hover:bg-forest-light">
                Email client
              </a>
              <a href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`} className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-forest-dark hover:border-forest">
                Call client
              </a>
              <form action="/api/inquiries" method="post" className="inline">
                <input type="hidden" name="id" value={inquiry.id} />
                <input type="hidden" name="action" value="approve" />
                <button type="submit" className="rounded-full border border-forest bg-forest/5 px-5 py-2.5 text-sm font-medium text-forest-dark hover:bg-forest/10">
                  Approve
                </button>
              </form>
              <form action="/api/inquiries" method="post" className="inline">
                <input type="hidden" name="id" value={inquiry.id} />
                <input type="hidden" name="action" value="invoice" />
                <button type="submit" className="rounded-full border border-gold/30 bg-gold/10 px-5 py-2.5 text-sm font-medium text-forest-dark hover:bg-gold/20">
                  Send invoice
                </button>
              </form>
            </div>
            <details className="mt-6 rounded-2xl bg-cream p-4">
              <summary className="cursor-pointer font-semibold text-forest-dark">Compose response from catalog</summary>
              <div className="mt-4 space-y-4">
                {templates.filter((template) => template.inquiryType === inquiry.inquiryType || template.inquiryType === "general").map((template) => (
                  <form key={template.id} action="/api/admin/inquiries/respond" method="post" className="rounded-2xl border border-line bg-paper p-4 space-y-3">
                    <input type="hidden" name="id" value={inquiry.id} />
                    <p className="text-sm font-semibold text-forest-dark">{template.name}</p>
                    <input name="subject" defaultValue={personalize(template.subject, inquiry.name)} className="w-full rounded border border-line p-2 text-sm" />
                    <textarea name="body" defaultValue={personalize(template.body, inquiry.name)} rows={6} className="w-full rounded border border-line p-2 text-sm" />
                    <button className="rounded-full bg-forest px-4 py-2 text-sm text-cream">Send response</button>
                  </form>
                ))}
              </div>
            </details>
          </div>
        ))}
      </div>
    </main>
  );
}
