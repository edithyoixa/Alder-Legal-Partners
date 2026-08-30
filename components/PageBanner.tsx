export default function PageBanner({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-forest-dark py-16 text-cream">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold-light uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {description && <p className="mt-4 text-cream/75">{description}</p>}
      </div>
    </section>
  );
}
