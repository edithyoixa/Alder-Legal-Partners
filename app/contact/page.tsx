import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { IconPhone, IconMail, IconPin } from "@/components/icons";
import { firm, offices } from "@/lib/data";
import { phoneHref, readFirmSettings } from "@/lib/firm-settings";

export const metadata: Metadata = {
  title: `Contact | ${firm.name}`,
};

export default async function ContactPage() {
  const settings = await readFirmSettings();

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Book a Consultation"
        description="Tell us a bit about your situation and we'll follow up to schedule your initial consultation."
      />
      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-xl text-forest-dark">Contact Details</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink">
            <li className="flex items-center gap-3">
              <IconPhone className="h-5 w-5 text-gold" />
              <a href={phoneHref(settings.phone)} className="hover:text-forest">{settings.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <IconMail className="h-5 w-5 text-gold" />
              <a href={`mailto:${firm.email}`} className="hover:text-forest">{firm.email}</a>
            </li>
          </ul>

          <h2 className="mt-10 text-xl text-forest-dark">Our Offices</h2>
          <ul className="mt-5 space-y-5">
            {offices.map((o) => (
              <li key={o.slug} className="flex items-start gap-3 text-sm text-ink">
                <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  <strong className="block text-forest-dark">{o.city}</strong>
                  {o.address1}, {o.address2}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </section>
    </>
  );
}
