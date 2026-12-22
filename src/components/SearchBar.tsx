"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default function SearchBar({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => (q.trim().length > 1 ? searchProducts(q).slice(0, 6) : []), [q]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!q.trim()) return;
    setOpen(false);
    onNavigate?.();
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <div ref={boxRef} className="relative w-full">
      <form onSubmit={submit} className="flex items-center">
        <div className="flex w-full items-center gap-2 rounded-full border border-border bg-bg-elevated px-4 py-2.5 shadow-sm transition focus-within:border-brand focus-within:ring-2 focus-within:ring-ring/40">
          <Search width={18} height={18} className="shrink-0 text-fg-subtle" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search ARVÉN — try 'linen shirt' or 'knitwear'"
            className="w-full bg-transparent text-sm outline-none placeholder:text-fg-subtle"
          />
          {q && (
            <button type="button" aria-label="Clear" onClick={() => setQ("")}>
              <X width={16} height={16} className="text-fg-subtle hover:text-fg" />
            </button>
          )}
        </div>
      </form>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="card absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden p-2 shadow-[var(--shadow)]"
          >
            {results.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-bg"
              >
                <span
                  className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg"
                  style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-fg">{p.name}</p>
                  <p className="text-xs text-fg-subtle">{p.brand}</p>
                </div>
                <span className="text-sm font-bold text-brand">{formatPrice(p.price)}</span>
              </Link>
            ))}
            <button
              onClick={() => submit()}
              className="mt-1 w-full rounded-xl py-2 text-center text-sm font-semibold text-brand transition hover:bg-bg"
            >
              See all results for “{q}”
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
