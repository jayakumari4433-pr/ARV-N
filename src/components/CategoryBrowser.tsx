"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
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

  const labelCls = "mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle";
  const itemCls = (active: boolean) =>
    `text-left text-sm transition ${active ? "font-semibold text-fg" : "text-fg-muted hover:text-fg"}`;

  const FilterPanel = (
    <div className="divide-y divide-border">
      {/* Category */}
      <div className="pb-7">
        <h4 className={labelCls}>Category</h4>
        <ul className="space-y-2.5">
          <li>
            <button onClick={() => setSub(null)} className={itemCls(!sub)}>
              All
            </button>
          </li>
          {category.subcategories.map((s) => (
            <li key={s.slug}>
              <button onClick={() => setSub(s.slug)} className={itemCls(sub === s.slug)}>
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div className="py-7">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle">Price</h4>
          <span className="text-xs text-fg-muted">Up to ${maxPrice}</span>
        </div>
        <input
          type="range"
          min={20}
          max={priceCeiling}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="arven-range w-full"
        />
        <div className="mt-2 flex justify-between text-[11px] text-fg-subtle">
          <span>$20</span>
          <span>${priceCeiling}</span>
        </div>
      </div>

      {/* Rating */}
      <div className="py-7">
        <h4 className={labelCls}>Rating</h4>
        <ul className="space-y-2.5">
          {[0, 4, 4.5].map((r) => (
            <li key={r}>
              <button onClick={() => setMinRating(r)} className={itemCls(minRating === r)}>
                {r === 0 ? "All ratings" : `${r.toFixed(1)} & up`}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* On sale */}
      <div className="pt-7">
        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-sm text-fg-muted">On sale only</span>
          <input
            type="checkbox"
            checked={onlyDeals}
            onChange={(e) => setOnlyDeals(e.target.checked)}
            className="h-4 w-4 accent-[var(--brand)]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="grid gap-x-10 lg:grid-cols-[220px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">{FilterPanel}</div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-8 flex items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-sm text-fg-muted">
            <span className="text-fg">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal width={15} height={15} /> Filters
            </button>
            <div className="relative flex items-center">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium text-fg outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                width={15}
                height={15}
                className="pointer-events-none absolute right-0 text-fg-muted"
              />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl font-medium">Nothing matches those filters</p>
            <p className="mt-2 text-sm text-fg-muted">Try adjusting your selection.</p>
            <button
              onClick={() => {
                setSub(null);
                setMaxPrice(priceCeiling);
                setOnlyDeals(false);
                setMinRating(0);
              }}
              className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] underline underline-offset-4 transition hover:text-fg-muted"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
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
