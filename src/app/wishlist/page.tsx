"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { productById } from "@/lib/data";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const wishlist = useStore((s) => s.wishlist);
  const hydrated = useStore((s) => s.hydrated);
  const items = wishlist.map((id) => productById.get(id)).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-500/15 text-rose-500">
          <Heart width={24} height={24} fill="currentColor" />
        </span>
        <div>
          <h1 className="text-3xl font-black">Your Wishlist</h1>
          <p className="text-sm text-fg-muted">
            {hydrated ? `${items.length} saved item${items.length === 1 ? "" : "s"}` : "Loading…"}
          </p>
        </div>
      </div>

      {hydrated && items.length === 0 ? (
        <div className="card grid place-items-center gap-4 p-16 text-center">
          <span className="text-6xl">💔</span>
          <p className="text-xl font-bold">No favorites yet</p>
          <p className="max-w-sm text-sm text-fg-muted">
            Tap the heart on any product to save it here for later.
          </p>
          <Link href="/" className="btn-brand rounded-full px-6 py-2.5 text-sm font-bold">
            Discover products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p!.id} product={p!} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
