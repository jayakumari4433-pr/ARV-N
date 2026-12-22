import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, getCategory, productsByCategory } from "@/lib/data";
import CategoryBrowser from "@/components/CategoryBrowser";

const CATEGORY_IMG: Record<string, string> = {
  men: "1490481651871-ab68de25d43d",
  women: "1485968579580-b6d095142e6e",
  unisex: "1618354691373-d851c5c3a990",
};

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Category" };
  return {
    title: cat.name,
    description: `${cat.tagline}. Shop ${cat.name.toLowerCase()} on Lumora.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = productsByCategory(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        <span className="font-semibold text-fg">{category.name}</span>
      </nav>

      {/* Banner */}
      <div
        className="relative mb-8 flex min-h-[18rem] flex-col justify-end overflow-hidden rounded-2xl p-8 text-white md:min-h-[22rem] md:p-12"
        style={{ background: `linear-gradient(135deg, ${category.gradient[0]}, ${category.gradient[1]})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://images.unsplash.com/photo-${CATEGORY_IMG[category.slug]}?auto=format&fit=crop&w=1600&h=700&q=75`}
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">ARVÉN</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold md:text-6xl">{category.name}</h1>
          <p className="mt-1 max-w-md text-white/85">{category.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {category.subcategories.map((s) => (
              <Link
                key={s.slug}
                href={`/category/${category.slug}?sub=${s.slug}`}
                className="rounded-full border border-white/40 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.1em] backdrop-blur transition hover:bg-white hover:text-black"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="py-20 text-center text-fg-muted">Loading products…</div>}>
        <CategoryBrowser category={category} products={products} />
      </Suspense>
    </div>
  );
}
