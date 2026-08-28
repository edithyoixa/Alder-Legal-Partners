import { CTAButton } from "@/components/ui";
import { readFirmSettings } from "@/lib/firm-settings";

export default async function Process() {
  const settings = await readFirmSettings();

  return (
    <section className="bg-forest py-20 text-cream">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl md:text-4xl">We all collaborate on your case together</h2>
        <h3 className="mt-8 text-lg text-gold-light">Your Initial Consultation</h3>
        <p className="mt-4 text-cream/75">
          You are our family, and we help you like we would help our own. We
          invite you to bring your case and your questions to us even if you
          don&apos;t end up retaining us &mdash; we&apos;d rather you consult
          with a couple of lawyers and choose the right fit than feel
          pressured to choose us.
        </p>
        <p className="mt-4 text-cream/75">
          We charge for our initial consultation because it filters for
          clients who are serious about resolving their matter, and it lets
          us give you our full attention and honest advice from the very
          first meeting.
        </p>
        <div className="mt-8">
          <CTAButton href="/contact">
            Call {settings.phone} or Book Online
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
