"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";
import { products, searchProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

type SortKey = "relevance" | "price-asc" | "price-desc" | "rating";

export default function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const [sort, setSort] = useState<SortKey>("relevance");

  const base = useMemo(() => {
    const term = q.toLowerCase();
    if (term === "deal") return products.filter((p) => p.oldPrice);
    if (term === "trending") return products.filter((p) => p.reviews > 3000);
    if (term === "new") return products.filter((p) => p.badge === "New" || p.stock > 25);
    return searchProducts(q);
  }, [q]);

  const results = useMemo(() => {
    const list = [...base];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [base, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-fg-subtle">Search results</p>
          <h1 className="text-3xl font-black">
            {q ? <>“{q}”</> : "Everything"}
          </h1>
          <p className="mt-1 text-sm text-fg-muted">
            <span className="font-bold text-fg">{results.length}</span> products found
          </p>
        </div>
        {results.length > 0 && (
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-border bg-bg-elevated px-4 py-2 text-sm font-semibold outline-none focus:border-brand"
          >
            <option value="relevance">Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top rated</option>
          </select>
        )}
      </div>

      {results.length === 0 ? (
        <div className="card grid place-items-center gap-4 p-16 text-center">
          <span className="text-6xl">🔍</span>
          <p className="text-xl font-bold">No results for “{q}”</p>
          <p className="max-w-sm text-sm text-fg-muted">
            Try a different search, or browse our categories to discover something new.
          </p>
          <Link href="/" className="btn-brand rounded-full px-6 py-2.5 text-sm font-bold">
            Back to home
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
