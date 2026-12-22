import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, getCollection } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollection(slug);
  if (!col) return { title: "Collection" };
  return { title: col.name, description: col.blurb };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollection(slug);
  if (!col) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        <Link href="/collections" className="transition hover:text-brand">Collections</Link>
        <span>/</span>
        <span className="font-semibold text-fg">{col.name}</span>
      </nav>

      <div
        className="relative mb-10 overflow-hidden rounded-2xl p-10 text-white md:p-16"
        style={{ background: `linear-gradient(135deg, ${col.gradient[0]}, ${col.gradient[1]})` }}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Collection</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">{col.name}</h1>
        <p className="mt-2 max-w-md text-white/85">{col.blurb}</p>
      </div>

      {col.items.length === 0 ? (
        <p className="py-16 text-center text-fg-muted">This edit is being restocked — check back soon.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {col.items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
