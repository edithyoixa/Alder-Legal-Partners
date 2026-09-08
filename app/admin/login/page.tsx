"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))) });
    if (!response.ok) return setError("Invalid username or password.");
    router.push("/admin");
    router.refresh();
  }
  return <main className="admin-login"><form onSubmit={submit}><a className="brand" href="/"><b>A</b><span>AURELIA</span></a><p className="eyebrow">Operations portal</p><h1>Welcome back.</h1><label>Username<input name="username" autoComplete="username" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label><button className="button">Sign in →</button>{error && <p className="form-message error">{error}</p>}</form></main>;
}
