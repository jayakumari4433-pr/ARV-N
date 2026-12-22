"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { categories } from "@/lib/data";

export default function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [active, setActive] = useState(categories[0].slug);
  const current = categories.find((c) => c.slug === active)!;

  return (
    <div className="grid grid-cols-[260px_1fr] overflow-hidden">
      {/* Category rail */}
      <div className="border-r border-border bg-bg p-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            onMouseEnter={() => setActive(c.slug)}
            onClick={onNavigate}
            className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] transition ${
              active === c.slug ? "bg-surface text-fg shadow-sm" : "text-fg-muted hover:text-fg"
            }`}
          >
            <span>{c.name}</span>
            <ChevronRight width={15} height={15} className={active === c.slug ? "opacity-100" : "opacity-0"} />
          </Link>
        ))}
      </div>

      {/* Subcategory panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2 }}
          className="p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-fg">{current.name}</h3>
              <p className="text-sm text-fg-subtle">{current.tagline}</p>
            </div>
            <Link
              href={`/category/${current.slug}`}
              onClick={onNavigate}
              className="text-sm font-semibold text-brand hover:underline"
            >
              Shop all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-3">
            {current.subcategories.map((s) => (
              <Link
                key={s.slug}
                href={`/category/${current.slug}?sub=${s.slug}`}
                onClick={onNavigate}
                className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-fg-muted transition hover:bg-bg hover:text-fg"
              >
                {s.name}
                <span className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
