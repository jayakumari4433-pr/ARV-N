"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        aria-label="Scroll left"
        onClick={() => scrollBy(-1)}
        className="absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 place-items-center rounded-full border border-border bg-bg-elevated p-2 shadow-md transition hover:border-brand md:grid"
      >
        <ChevronLeft width={20} height={20} />
      </button>
      <button
        aria-label="Scroll right"
        onClick={() => scrollBy(1)}
        className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 place-items-center rounded-full border border-border bg-bg-elevated p-2 shadow-md transition hover:border-brand md:grid"
      >
        <ChevronRight width={20} height={20} />
      </button>
      <div
        ref={ref}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {products.map((p, i) => (
          <div key={p.id} className="w-[260px] shrink-0 snap-start sm:w-[280px]">
            <ProductCard product={p} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
