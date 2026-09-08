"use client";

import { FormEvent, useEffect, useState } from "react";

type Aircraft = { id: string; name: string; category: string; passengers: number; rangeNm: number; imageUrl: string | null; active: boolean };
type Inquiry = { id: string; name: string; email: string; status: string; createdAt: string; departure?: string; destination?: string; organization?: string; interest?: string };
type Dashboard = { aircraft: Aircraft[]; charterRequests: Inquiry[]; partnerInquiries: Inquiry[] };
const emptyAircraft = { name: "", category: "Light Jet", passengers: 7, rangeNm: 1500, imageUrl: "", active: true };

export default function AdminDashboard() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [form, setForm] = useState({ ...emptyAircraft });
  const [editing, setEditing] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  async function load() { const response = await fetch("/api/admin/dashboard"); if (response.status === 401) location.assign("/admin/login"); else setData(await response.json()); }
  useEffect(() => { void load(); }, []);
  async function saveAircraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/aircraft", { method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing ? { ...form, id: editing } : form) });
    if (!response.ok) return setNotice("Unable to save aircraft.");
    setForm({ ...emptyAircraft }); setEditing(null); setNotice("Aircraft saved. The public fleet updates immediately."); await load();
  }
  async function removeAircraft(id: string) { if (!confirm("Remove this aircraft from the fleet?")) return; await fetch(`/api/aircraft?id=${id}`, { method: "DELETE" }); await load(); }
  async function updateStatus(type: "charter" | "partner", id: string, status: string) { await fetch("/api/admin/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, id, status }) }); await load(); }
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); location.assign("/admin/login"); }
  if (!data) return <main className="admin-shell"><p>Loading operations portal…</p></main>;
  return <main className="admin-shell"><header className="admin-top"><a className="brand" href="/"><b>A</b><span>AURELIA</span></a><div><a href="/" target="_blank">View public site ↗</a><button onClick={logout}>Sign out</button></div></header><section className="admin-heading"><p className="eyebrow">Operations portal</p><h1>Command center</h1><p>Manage fleet availability and follow every client and partner conversation.</p></section><section className="admin-stats"><div><b>{data.aircraft.filter((item) => item.active).length}</b><span>Active aircraft</span></div><div><b>{data.charterRequests.filter((item) => item.status === "NEW").length}</b><span>New charter requests</span></div><div><b>{data.partnerInquiries.filter((item) => item.status === "NEW").length}</b><span>New partner enquiries</span></div></section><section className="admin-grid"><div className="admin-panel"><p className="eyebrow">Fleet management</p><h2>{editing ? "Edit aircraft" : "Add aircraft"}</h2><form onSubmit={saveAircraft}><label>Aircraft name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required /></label><div className="form-row"><label>Passengers<input type="number" min="1" value={form.passengers} onChange={(e) => setForm({ ...form, passengers: Number(e.target.value) })} required /></label><label>Range (nm)<input type="number" min="1" value={form.rangeNm} onChange={(e) => setForm({ ...form, rangeNm: Number(e.target.value) })} required /></label></div><label>Image URL <small>Optional</small><input type="url" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://…" /></label><label className="check"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Show on public fleet</label><button className="button">{editing ? "Save changes →" : "Add aircraft →"}</button>{notice && <p className="form-message success">{notice}</p>}</form></div><div className="admin-panel"><p className="eyebrow">Live fleet</p><h2>Aircraft display</h2><div className="admin-list">{data.aircraft.map((item) => <article key={item.id}><div>{item.imageUrl ? <img src={item.imageUrl} alt="" /> : <span className="image-placeholder">A</span>}<div><b>{item.name}</b><small>{item.category} · {item.passengers} guests · {item.rangeNm.toLocaleString()} nm</small></div></div><div><button onClick={() => { setEditing(item.id); setForm({ name: item.name, category: item.category, passengers: item.passengers, rangeNm: item.rangeNm, imageUrl: item.imageUrl ?? "", active: item.active }); }}>Edit</button><button className="danger" onClick={() => void removeAircraft(item.id)}>Remove</button></div></article>)}{data.aircraft.length === 0 && <p>No aircraft yet. Add your first fleet listing.</p>}</div></div></section><InquiryList title="Charter requests" items={data.charterRequests} type="charter" onStatus={updateStatus} /><InquiryList title="Partner enquiries" items={data.partnerInquiries} type="partner" onStatus={updateStatus} /></main>;
}

function InquiryList({ title, items, type, onStatus }: { title: string; items: Inquiry[]; type: "charter" | "partner"; onStatus: (type: "charter" | "partner", id: string, status: string) => Promise<void> }) {
  return <section className="admin-panel inquiries"><p className="eyebrow">{title}</p><div className="admin-list">{items.map((item) => <article key={item.id}><div><b>{item.name}</b><small>{item.email} · {item.departure ? `${item.departure} → ${item.destination}` : `${item.organization} · ${item.interest}`}</small></div><select value={item.status} onChange={(e) => void onStatus(type, item.id, e.target.value)}><option>NEW</option><option>CONTACTED</option><option>QUALIFIED</option><option>CLOSED</option></select></article>)}{items.length === 0 && <p>No enquiries yet.</p>}</div></section>;
}
