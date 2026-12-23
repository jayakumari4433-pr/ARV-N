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
  const [color, setColor] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const priceCeiling = useMemo(
    () => Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50,
    [products],
  );

  // counts + available colours for a richer, more informative panel
  const subCounts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const p of products) m[p.subcategory] = (m[p.subcategory] ?? 0) + 1;
    return m;
  }, [products]);

  const palette = useMemo(() => {
    const seen = new Set<string>();
    for (const p of products) p.colors?.forEach((c) => seen.add(c));
    return Array.from(seen);
  }, [products]);

  const activeFilters = !!sub || !!color || onlyDeals || minRating > 0 || maxPrice < priceCeiling;

  function clearAll() {
    setSub(null);
    setColor(null);
    setMaxPrice(priceCeiling);
    setOnlyDeals(false);
    setMinRating(0);
  }

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (!sub || p.subcategory === sub) &&
        p.price <= maxPrice &&
        p.rating >= minRating &&
        (!color || !!p.colors?.includes(color)) &&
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
  }, [products, sub, sort, maxPrice, minRating, onlyDeals, color]);

  const labelCls = "mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle";
  const COLOR_NAMES: Record<string, string> = {
    "#F1EDE5": "Ivory",
    "#222522": "Charcoal",
    "#737B69": "Olive",
    "#A59B88": "Taupe",
    "#C4A77D": "Champagne",
  };
  const colorName = (hex: string) => COLOR_NAMES[hex.toUpperCase()] ?? hex;

  const catRow = (
    key: string,
    label: string,
    count: number | null,
    active: boolean,
    onClick: () => void,
  ) => (
    <button
      key={key}
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition ${
        active ? "bg-bg font-semibold text-fg" : "text-fg-muted hover:bg-bg hover:text-fg"
      }`}
    >
      <span>{label}</span>
      {count !== null && <span className="text-xs text-fg-subtle">{count}</span>}
    </button>
  );

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em]">Filters</h3>
        {activeFilters && (
          <button
            onClick={clearAll}
            className="text-xs font-medium text-fg-muted underline underline-offset-2 transition hover:text-fg"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4 className={labelCls}>Category</h4>
        <div className="-mx-2.5 space-y-0.5">
          {catRow("all", "All", products.length, !sub, () => setSub(null))}
          {category.subcategories.map((s) =>
            catRow(s.slug, s.name, subCounts[s.slug] ?? 0, sub === s.slug, () => setSub(s.slug)),
          )}
        </div>
      </div>

      {/* Colour */}
      <div className="border-t border-border pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle">Colour</h4>
          <span className="text-xs text-fg-muted">{color ? colorName(color) : "All"}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {palette.map((c) => (
            <button
              key={c}
              onClick={() => setColor(color === c ? null : c)}
              aria-label={colorName(c)}
              title={colorName(c)}
              className={`h-7 w-7 rounded-full border border-border transition hover:scale-110 ${
                color === c ? "ring-2 ring-fg ring-offset-2 ring-offset-bg-elevated" : ""
              }`}
              style={{ background: c }}
            />
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-border pt-6">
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
      <div className="border-t border-border pt-6">
        <h4 className={labelCls}>Rating</h4>
        <div className="-mx-2.5 space-y-0.5">
          {[0, 4, 4.5].map((r) =>
            catRow(
              `rating-${r}`,
              r === 0 ? "All ratings" : `${r.toFixed(1)} & up`,
              null,
              minRating === r,
              () => setMinRating(r),
            ),
          )}
        </div>
      </div>

      {/* On sale toggle */}
      <div className="border-t border-border pt-6">
        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-sm">On sale only</span>
          <button
            type="button"
            role="switch"
            aria-checked={onlyDeals}
            onClick={() => setOnlyDeals(!onlyDeals)}
            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
              onlyDeals ? "bg-fg" : "bg-border"
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-bg-elevated shadow-sm transition-all ${
                onlyDeals ? "left-[18px]" : "left-0.5"
              }`}
            />
          </button>
        </label>
      </div>
    </div>
  );

  return (
    <div className="grid gap-x-10 lg:grid-cols-[250px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-border bg-bg-elevated p-6">
          {FilterPanel}
        </div>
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
              onClick={clearAll}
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
              <div className="mb-4 flex justify-end">
                <button aria-label="Close" onClick={() => setFiltersOpen(false)}>
                  <X width={22} height={22} />
                </button>
              </div>
              {FilterPanel}
              <button
                onClick={() => setFiltersOpen(false)}
                className="btn-brand mt-8 w-full rounded-lg py-3.5 text-sm font-semibold uppercase tracking-[0.12em]"
              >
                Show {filtered.length} pieces
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
