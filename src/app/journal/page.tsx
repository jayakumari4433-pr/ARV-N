import type { Metadata } from "next";
import Link from "next/link";
import { articleImage, articles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on style, care, and craft from the ARVÉN studio.",
};

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <header className="mx-auto max-w-2xl py-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">ARVÉN</p>
        <h1 className="mt-3 font-serif text-4xl font-medium md:text-5xl">The Journal</h1>
        <p className="mt-3 text-fg-muted">Notes on style, care, and craft from the studio.</p>
      </header>

      {/* Lead article */}
      <Link
        href={`/journal/${lead.slug}`}
        className="group mt-6 grid gap-6 overflow-hidden rounded-2xl md:grid-cols-2 md:items-center"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={articleImage(lead.image)}
            alt={lead.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fg-subtle">
            {lead.category} · {lead.date}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">{lead.title}</h2>
          <p className="mt-3 text-fg-muted">{lead.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
            Read article <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>

      {/* Grid */}
      <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((a) => (
          <Link key={a.slug} href={`/journal/${a.slug}`} className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={articleImage(a.image)}
                alt={a.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-fg-subtle">
              {a.category} · {a.readTime}
            </p>
            <h3 className="mt-2 font-serif text-xl font-medium transition group-hover:text-fg-muted">
              {a.title}
            </h3>
            <p className="mt-1.5 text-sm text-fg-muted">{a.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
