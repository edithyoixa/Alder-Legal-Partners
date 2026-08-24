"use client";

import Link from "next/link";
import { useState } from "react";
import { firm, practiceAreas, offices } from "@/lib/data";
import { IconMenu, IconClose, IconPhone } from "./icons";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/lawyers", label: "Our Team" },
  { href: "/cases", label: "Case Results" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [practicesOpen, setPracticesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-xl text-forest-dark">
          {firm.name}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <div
            className="group relative"
            onMouseEnter={() => setPracticesOpen(true)}
            onMouseLeave={() => setPracticesOpen(false)}
          >
            <button className="text-sm font-medium text-ink hover:text-forest">
              Practice Areas
            </button>
            {practicesOpen && (
              <div className="absolute left-0 top-full w-64 rounded-lg border border-line bg-paper py-2 shadow-lg">
                {practiceAreas.map((pa) => (
                  <Link
                    key={pa.slug}
                    href={`/practice-areas/${pa.slug}`}
                    className="block px-4 py-2 text-sm text-ink hover:bg-cream hover:text-forest"
                  >
                    {pa.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink hover:text-forest"
            >
              {l.label}
            </Link>
          ))}

          <div className="group relative">
            <button className="text-sm font-medium text-ink hover:text-forest">
              Locations
            </button>
            <div className="absolute left-0 top-full hidden w-56 rounded-lg border border-line bg-paper py-2 shadow-lg group-hover:block">
              {offices.map((o) => (
                <Link
                  key={o.slug}
                  href={`/offices/${o.slug}`}
                  className="block px-4 py-2 text-sm text-ink hover:bg-cream hover:text-forest"
                >
                  {o.city}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={firm.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-forest-dark"
          >
            <IconPhone className="h-4 w-4 text-gold" />
            {firm.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-cream hover:bg-forest-light"
          >
            Book a Consultation
          </Link>
        </div>

        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-paper px-6 py-4 lg:hidden">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Practice Areas
          </p>
          {practiceAreas.map((pa) => (
            <Link
              key={pa.slug}
              href={`/practice-areas/${pa.slug}`}
              className="block py-2 text-sm text-ink"
              onClick={() => setMobileOpen(false)}
            >
              {pa.name}
            </Link>
          ))}
          <div className="my-3 border-t border-line" />
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block py-2 text-sm text-ink"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 block rounded-full bg-forest px-5 py-2.5 text-center text-sm font-medium text-cream"
            onClick={() => setMobileOpen(false)}
          >
            Book a Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
