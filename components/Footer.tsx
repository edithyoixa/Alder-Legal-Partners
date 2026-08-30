import Link from "next/link";
import { firm, practiceAreas, offices } from "@/lib/data";
import { phoneHref, readFirmSettings } from "@/lib/firm-settings";
import { IconPhone, IconPin, IconMail } from "./icons";

export default async function Footer() {
  const settings = await readFirmSettings();

  return (
    <footer className="bg-forest-dark text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-serif text-lg text-cream">{firm.name}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-gold-light">About Us</Link></li>
              <li><Link href="/cases" className="hover:text-gold-light">Case Results</Link></li>
              <li><Link href="/blog" className="hover:text-gold-light">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-gold-light">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-cream">Practice Areas</h3>
            <ul className="space-y-2 text-sm">
              {practiceAreas.map((pa) => (
                <li key={pa.slug}>
                  <Link href={`/practice-areas/${pa.slug}`} className="hover:text-gold-light">
                    {pa.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-cream">Our Team</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/lawyers" className="hover:text-gold-light">View All Attorneys</Link></li>
              {offices.map((o) => (
                <li key={o.slug}>
                  <Link href={`/offices/${o.slug}`} className="hover:text-gold-light">
                    {o.city} Office
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-cream">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <IconPhone className="h-4 w-4 text-gold" />
                <a href={phoneHref(settings.phone)} className="hover:text-gold-light">{settings.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <IconMail className="h-4 w-4 text-gold" />
                <a href={`mailto:${firm.email}`} className="hover:text-gold-light">{firm.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{firm.addressShort}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} {firm.name}. All rights reserved.</p>
          <p>This is a template site. All content is placeholder text.</p>
        </div>
      </div>
    </footer>
  );
}
