import Link from "next/link";
import { IconArrowRight } from "./icons";

export function Avatar({
  initials,
  size = "md",
}: {
  initials: string;
  size?: "md" | "lg";
}) {
  const sizeClasses = size === "lg" ? "h-40 w-40 text-3xl" : "h-24 w-24 text-xl";
  return (
    <div
      className={`${sizeClasses} flex shrink-0 items-center justify-center rounded-full bg-forest text-gold-light font-serif`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

export function CTAButton({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors";
  const variants: Record<string, string> = {
    solid: "bg-gold text-forest-dark hover:bg-gold-light",
    outline: "border border-cream/40 text-cream hover:bg-cream/10",
    ghost: "text-forest hover:text-gold underline underline-offset-4",
  };
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl text-forest-dark">{title}</h2>
    </div>
  );
}

export function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-gold"
    >
      {children}
      <IconArrowRight className="h-4 w-4" />
    </Link>
  );
}
