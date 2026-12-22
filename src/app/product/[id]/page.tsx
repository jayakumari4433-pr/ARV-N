import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategory, productById, products, relatedProducts } from "@/lib/data";
import ProductDetail from "@/components/ProductDetail";
import ProductRail from "@/components/ProductRail";
import SectionHeader from "@/components/SectionHeader";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = productById.get(id);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById.get(id);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        {category && (
          <>
            <Link href={`/category/${category.slug}`} className="transition hover:text-brand">
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="line-clamp-1 font-semibold text-fg">{product.name}</span>
      </nav>

      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeader eyebrow="More to explore" title="You might also like" subtitle="Hand-picked from the same edit" />
          <ProductRail products={related} />
        </section>
      )}
    </div>
  );
}
