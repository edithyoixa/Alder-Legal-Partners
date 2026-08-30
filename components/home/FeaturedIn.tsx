const outlets = [
  "The Northwest Business Journal",
  "Cascade Legal Weekly",
  "Regional Bar Review",
  "Pacific Business Times",
  "Harborview Daily",
];

export default function FeaturedIn() {
  return (
    <section className="border-t border-line bg-paper py-14">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h3 className="text-xs font-semibold tracking-[0.25em] text-ink-muted uppercase">
          Featured In
        </h3>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-ink-muted/70">
          {outlets.map((o) => (
            <span key={o}>{o}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
