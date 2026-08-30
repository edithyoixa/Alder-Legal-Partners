import { SectionHeading } from "@/components/ui";
import { benefits } from "@/lib/data";

export default function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Why Alder"
        title="The Benefits of Choosing Alder Legal Partners"
        center
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <div
            key={b}
            className="rounded-xl border border-line bg-paper p-6 text-sm text-ink"
          >
            <div className="mb-3 h-1.5 w-8 rounded-full bg-gold" />
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}
