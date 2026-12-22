"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Heart, Leaf, Minus, Plus, RefreshCw, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/store";
import { cn, discountPct, formatPrice, seededRandom } from "@/lib/utils";
import ProductMedia from "./ProductMedia";
import Rating from "./Rating";

const REVIEWERS =["Jordan M.", "Priya S.", "Alex T.", "Sam R.", "Noah K.", "Ava L."];
const REVIEW_TEXT = [
  "Exceeded my expectations — the quality is genuinely impressive for the price.",
  "Shipping was ridiculously fast and the packaging felt premium. Very happy.",
  "Been using it daily for weeks now. Holds up great, would buy again.",
  "Exactly as described. Looks even better in person than in the photos.",
  "Solid purchase. Does everything I need without any fuss.",
];

const COLOR_NAMES: Record<string, string> = {
  "#F1EDE5": "Warm Ivory",
  "#222522": "Deep Charcoal",
  "#737B69": "Olive",
  "#A59B88": "Taupe",
  "#C4A77D": "Champagne",
};
const colorName = (hex?: string) => (hex ? COLOR_NAMES[hex.toUpperCase()] ?? hex : "");

export default function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlisted = useStore((s) => s.wishlist.includes(product.id));

  const [activeImg, setActiveImg] = useState(0);
  const gallery = product.images;
  const [color, setColor] = useState(product.colors?.[0]);
  const [size, setSize] = useState<string | undefined>(
    product.sizes.length === 1 ? product.sizes[0] : undefined,
  );
  const [sizeError, setSizeError] = useState(false);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"details" | "features" | "reviews">("details");
  const [added, setAdded] = useState(false);

  const off = discountPct(product.price, product.oldPrice);

  const reviews = useMemo(() => {
    const rnd = seededRandom(product.id + "r");
    return Array.from({ length: 4 }).map((_, i) => ({
      name: REVIEWERS[Math.floor(rnd() * REVIEWERS.length)],
      stars: Math.round((4 + rnd()) * 2) / 2,
      text: REVIEW_TEXT[Math.floor(rnd() * REVIEW_TEXT.length)],
      verified: rnd() > 0.2,
      days: Math.floor(1 + rnd() * 60),
      key: i,
    }));
  }, [product.id]);

  function handleAdd(buyNow = false) {
    if (!size) {
      setSizeError(true);
      return;
    }
    addToCart(product.id, qty, color, size);
    if (buyNow) {
      router.push("/checkout");
      return;
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  const inStock = product.stock > 0;

  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="lg:sticky lg:top-36 lg:self-start">
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ProductMedia
              product={product}
              imageUrl={gallery[activeImg]}
              className="aspect-[4/5] w-full rounded-xl"
            />
          </motion.div>
          <div className="mt-4 flex gap-3">
            {gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "relative h-20 w-20 overflow-hidden rounded-lg transition",
                  activeImg === i ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : "opacity-60 hover:opacity-100",
                )}
                style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brand">{product.brand}</p>
          <h1 className="mt-1 text-3xl font-black leading-tight md:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} reviews={product.reviews} size={16} />
            {product.badge && (
              <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-bold text-brand">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-4xl font-black">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="mb-1 text-lg text-fg-subtle line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            {off > 0 && (
              <span className="mb-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-sm font-semibold text-fg">
                Save {off}%
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-fg-subtle">
            Complimentary express shipping · Free 30-day returns
          </p>

          <p className="mt-5 text-fg-muted">{product.description}</p>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold">
                Colour: <span className="font-normal text-fg-muted">{colorName(color)}</span>
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    aria-label={`Colour ${colorName(c)}`}
                    onClick={() => setColor(c)}
                    className={cn(
                      "h-9 w-9 rounded-full border transition",
                      color === c ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : "border-border",
                    )}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes.length > 1 && (
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold">
                  Size{size ? <span className="font-normal text-fg-muted">: {size}</span> : null}
                </p>
                <Link
                  href="/size-guide"
                  className="text-xs font-medium text-fg-subtle underline underline-offset-2 hover:text-fg"
                >
                  Size guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    className={cn(
                      "min-w-11 rounded-md border px-3 py-2 text-sm font-medium transition",
                      size === s
                        ? "border-fg bg-fg text-bg"
                        : "border-border hover:border-fg",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="mt-2 text-xs font-semibold text-[#9f1239]">Please select a size.</p>
              )}
            </div>
          )}

          {/* Stock + qty */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1 rounded-full border border-border p-1">
              <button
                aria-label="Decrease"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-bg"
              >
                <Minus width={16} height={16} />
              </button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button
                aria-label="Increase"
                onClick={() => setQty((q) => q + 1)}
                className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-bg"
              >
                <Plus width={16} height={16} />
              </button>
            </div>
            {inStock ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted">
                <Check width={15} height={15} />
                {product.stock < 12 ? `Only ${product.stock} left` : "In stock"}
              </span>
            ) : (
              <span className="text-sm font-semibold text-[#9f1239]">Out of stock</span>
            )}
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={!inStock}
              onClick={() => handleAdd(false)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-lg py-4 text-sm font-semibold uppercase tracking-[0.12em] transition",
                added ? "bg-[#5f6657] text-white" : "btn-brand hover:brightness-110",
                !inStock && "cursor-not-allowed opacity-50",
              )}
            >
              {added ? (
                <>
                  <Check width={18} height={18} /> Added
                </>
              ) : (
                "Add to bag"
              )}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={!inStock}
              onClick={() => handleAdd(true)}
              className="flex-1 rounded-lg border border-fg/30 bg-transparent py-4 text-sm font-semibold uppercase tracking-[0.12em] transition hover:border-fg disabled:opacity-50"
            >
              Buy now
            </motion.button>
            <button
              aria-label="Wishlist"
              onClick={() => toggleWishlist(product.id)}
              className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-lg border border-border bg-bg-elevated text-fg transition hover:border-fg"
            >
              <Heart width={20} height={20} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Trust row */}
          <div className="mt-7 grid grid-cols-3 gap-3 text-center">
            {[
              { icon: Truck, label: "Free shipping", sub: "Over $150" },
              { icon: RefreshCw, label: "30-day returns", sub: "Easy & free" },
              { icon: Leaf, label: "Responsibly made", sub: "Ethical fabric" },
            ].map((t) => (
              <div key={t.label} className="card flex flex-col items-center gap-1 p-3">
                <t.icon width={20} height={20} className="text-brand" />
                <span className="text-xs font-bold">{t.label}</span>
                <span className="text-[11px] text-fg-subtle">{t.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14">
        <div className="flex gap-2 border-b border-border">
          {(["details", "features", "reviews"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "relative px-5 py-3 text-sm font-bold capitalize transition",
                tab === t ? "text-brand" : "text-fg-muted hover:text-fg",
              )}
            >
              {t === "reviews" ? `Reviews (${product.reviews.toLocaleString()})` : t}
              {tab === t && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-brand"
                />
              )}
            </button>
          ))}
        </div>

        <div className="py-6">
          {tab === "details" && (
            <div className="max-w-2xl space-y-3 text-fg-muted">
              <p>{product.description}</p>
              <p>
                Designed by {product.brand}, this {product.name} is part of our curated{" "}
                {product.subcategory.replace(/-/g, " ")} collection — chosen for quality, value, and
                the kind of everyday reliability that earns a permanent spot in your life.
              </p>
            </div>
          )}

          {tab === "features" && (
            <ul className="grid max-w-2xl gap-3 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 rounded-xl bg-bg-elevated p-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                    <Check width={15} height={15} />
                  </span>
                  <span className="text-sm font-medium">{f}</span>
                </li>
              ))}
            </ul>
          )}

          {tab === "reviews" && (
            <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
              <div className="card h-fit p-6 text-center">
                <p className="text-5xl font-black">{product.rating.toFixed(1)}</p>
                <Rating value={product.rating} size={16} className="mt-2 justify-center" />
                <p className="mt-2 text-sm text-fg-subtle">
                  {product.reviews.toLocaleString()} global ratings
                </p>
              </div>
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r.key} className="card p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/15 text-sm font-bold text-brand">
                          {r.name[0]}
                        </span>
                        <div>
                          <p className="text-sm font-bold">{r.name}</p>
                          {r.verified && (
                            <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              ✓ Verified purchase
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-fg-subtle">{r.days}d ago</span>
                    </div>
                    <Rating value={r.stars} size={13} className="mt-3" />
                    <p className="mt-2 text-sm text-fg-muted">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
