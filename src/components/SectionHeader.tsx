import Link from "next/link";

export default function SectionHeader({
  title,
  subtitle,
  href,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  eyebrow?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-5">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-fg-subtle">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl font-medium tracking-tight md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 text-sm text-fg-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-fg transition hover:text-fg-muted sm:inline-flex"
        >
          View all
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}
