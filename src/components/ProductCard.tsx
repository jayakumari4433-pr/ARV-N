"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn, discountPct, formatPrice } from "@/lib/utils";
import { useStore } from "@/lib/store";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  Bestseller: "bg-[#222522] text-[#f1ede5]",
  New: "bg-[#f1ede5] text-[#222522]",
  Deal: "bg-[#c4a77d] text-[#222522]",
  Limited: "bg-[#f1ede5] text-[#222522]",
  Trending: "bg-[#5f6657] text-white",
};

const badgeLabel: Record<NonNullable<Product["badge"]>, string> = {
  Bestseller: "Bestseller",
  New: "New",
  Deal: "Sale",
  Limited: "Limited",
  Trending: "Trending",
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlisted = useStore((s) => s.wishlist.includes(product.id));
  const off = discountPct(product.price, product.oldPrice);

  const hoverImg = product.images.find((im) => im !== product.image);
  const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];
  const href = `/product/${product.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link
        href={href}
        className="relative block aspect-[3/4] overflow-hidden rounded-lg"
        style={{ background: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      >
        <span className="absolute inset-0 grid place-items-center">
          <span className="font-serif text-xs uppercase tracking-[0.4em] text-white/30">ARVÉN</span>
        </span>

        {/* primary image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            hoverImg && "group-hover:opacity-0",
          )}
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.visibility = "hidden")}
        />
        {/* hover image */}
        {hoverImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={hoverImg}
            alt=""
            loading="lazy"
            decoding="async"
            aria-hidden
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* badge */}
        {product.badge && (
          <span
            className={cn(
              "absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] shadow-sm",
              badgeStyles[product.badge],
            )}
          >
            {badgeLabel[product.badge]}
            {product.badge === "Deal" && off > 0 ? ` −${off}%` : ""}
          </span>
        )}

        {/* wishlist (reveals on hover, always visible if saved) */}
        <button
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={cn(
            "absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#f1ede5]/90 text-[#222522] shadow-sm backdrop-blur transition hover:scale-110",
            wishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100",
          )}
        >
          <Heart width={16} height={16} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* quick add to bag (reveals on hover) */}
        <div className="absolute inset-x-3 bottom-3 z-10 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product.id, 1, product.colors?.[0], defaultSize);
            }}
            className="w-full rounded-md bg-[#222522]/95 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f1ede5] backdrop-blur transition hover:bg-[#222522]"
          >
            Add to bag
          </button>
        </div>
      </Link>

      {/* details */}
      <div className="mt-3 flex flex-col gap-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
          {product.brand}
        </p>
        <Link href={href} className="text-sm font-medium leading-snug text-fg transition hover:text-fg-muted">
          {product.name}
        </Link>
        <div className="mt-0.5 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-fg">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-fg-subtle line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 4).map((c) => (
                <span
                  key={c}
                  className="h-3 w-3 rounded-full border border-border"
                  style={{ background: c }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
