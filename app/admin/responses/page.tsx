import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { isValidAdminSession } from "@/lib/admin-auth";
import { readResponseTemplates } from "@/lib/response-catalog";

export default async function AdminResponsesPage() {
  if (!isValidAdminSession((await cookies()).get("admin-auth")?.value)) redirect("/admin/login");
  const templates = await readResponseTemplates();
  return <main className="mx-auto max-w-5xl px-6 py-16"><div className="mb-8 flex justify-between"><div><p className="text-xs uppercase tracking-[0.3em] text-gold">Admin</p><h1 className="mt-2 text-3xl font-semibold text-forest-dark">Response catalog</h1></div><Link href="/admin" className="rounded-full border border-line px-4 py-2 text-sm text-forest-dark">Back to dashboard</Link></div><div className="space-y-6">{templates.map((template) => <form key={template.id} action="/api/admin/response-catalog" method="post" className="rounded-3xl border border-line bg-paper p-6 space-y-4"><input type="hidden" name="id" value={template.id}/><input type="hidden" name="inquiryType" value={template.inquiryType}/><label className="block text-sm font-medium">Catalog name<input name="name" defaultValue={template.name} className="mt-1 w-full rounded border border-line p-2"/></label><label className="block text-sm font-medium">Email subject<input name="subject" defaultValue={template.subject} className="mt-1 w-full rounded border border-line p-2"/></label><label className="block text-sm font-medium">Response text<textarea name="body" defaultValue={template.body} rows={7} className="mt-1 w-full rounded border border-line p-2"/></label><p className="text-xs text-ink-muted">Use {"{{name}}"} to insert the inquirer&apos;s name.</p><button className="rounded-full bg-forest px-5 py-2 text-sm text-cream">Save template</button></form>)}</div></main>;
}
