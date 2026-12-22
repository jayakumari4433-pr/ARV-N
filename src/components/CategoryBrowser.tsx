"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import ProductCard from "./ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "reviews";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "rating", label: "Top rated" },
  { key: "reviews", label: "Most reviewed" },
];

export default function CategoryBrowser({
  category,
  products,
}: {
  category: Category;
  products: Product[];
}) {
  const searchParams = useSearchParams();
  const subParam = searchParams.get("sub");
  const validSub = category.subcategories.some((s) => s.slug === subParam) ? subParam : null;
  const [sub, setSub] = useState<string | null>(validSub);
  const [sort, setSort] = useState<SortKey>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(() =>
    Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50,
  );
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const priceCeiling = useMemo(
    () => Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50,
    [products],
  );

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (!sub || p.subcategory === sub) &&
        p.price <= maxPrice &&
        p.rating >= minRating &&
        (!onlyDeals || !!p.oldPrice),
    );
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        list = [...list].sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        list = [...list].sort((a, b) => b.reviews * b.rating - a.reviews * a.rating);
    }
    return list;
  }, [products, sub, sort, maxPrice, minRating, onlyDeals]);

  const FilterPanel = (
    <div className="space-y-7">
      <div>
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-fg-subtle">Collections</h4>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSub(null)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              !sub ? "border-fg bg-fg text-bg" : "border-border hover:border-fg"
            }`}
          >
            All
          </button>
          {category.subcategories.map((s) => (
            <button
              key={s.slug}
              onClick={() => setSub(s.slug)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                sub === s.slug ? "border-fg bg-fg text-bg" : "border-border hover:border-fg"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-fg-subtle">
          Max price: ${maxPrice}
        </h4>
        <input
          type="range"
          min={20}
          max={priceCeiling}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[var(--brand)]"
        />
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-fg-subtle">Rating</h4>
        <div className="flex flex-wrap gap-2">
          {[0, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                minRating === r ? "border-fg bg-fg text-bg" : "border-border hover:border-fg"
              }`}
            >
              {r === 0 ? "Any" : `${r}★ & up`}
            </button>
          ))}
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={onlyDeals}
          onChange={(e) => setOnlyDeals(e.target.checked)}
          className="h-4 w-4 accent-[var(--brand)]"
        />
        <span className="text-sm font-medium">On sale only</span>
      </label>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="card sticky top-36 p-5">{FilterPanel}</div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-sm text-fg-muted">
            <span className="font-bold text-fg">{filtered.length}</span> products
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-4 py-2 text-sm font-semibold lg:hidden"
            >
              <SlidersHorizontal width={15} height={15} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-border bg-bg-elevated px-4 py-2 text-sm font-semibold outline-none focus:border-brand"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card grid place-items-center gap-3 p-16 text-center">
            <span className="text-5xl">🔍</span>
            <p className="text-lg font-bold">No products match your filters</p>
            <button
              onClick={() => {
                setSub(null);
                setMaxPrice(priceCeiling);
                setOnlyDeals(false);
                setMinRating(0);
              }}
              className="text-sm font-semibold text-brand hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              className="fixed inset-x-0 bottom-0 z-[60] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-bg-elevated p-6 lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-black">Filters</h3>
                <button aria-label="Close" onClick={() => setFiltersOpen(false)}>
                  <X width={22} height={22} />
                </button>
              </div>
              {FilterPanel}
              <button
                onClick={() => setFiltersOpen(false)}
                className="btn-brand mt-6 w-full rounded-full py-3 text-sm font-bold"
              >
                Show {filtered.length} products
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
