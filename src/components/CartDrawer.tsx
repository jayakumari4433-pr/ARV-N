"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { productById } from "@/lib/data";
import { selectCartCount, useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const count = useStore(selectCartCount);

  const lines = cart
    .map((c) => ({ item: c, product: productById.get(c.id) }))
    .filter((l) => l.product);
  const subtotal = lines.reduce((sum, l) => sum + l.product!.price * l.item.qty, 0);
  const THRESHOLD = 150;
  const freeShip = subtotal >= THRESHOLD;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-bg-elevated"
          >
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="flex items-center gap-2 text-lg font-extrabold">
                <ShoppingBag width={20} height={20} /> Your Bag
                <span className="rounded-full bg-brand/15 px-2 py-0.5 text-xs font-bold text-brand">
                  {count}
                </span>
              </h2>
              <button aria-label="Close cart" onClick={() => setOpen(false)}>
                <X width={22} height={22} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <span className="text-6xl">🛒</span>
                <p className="text-lg font-bold">Your bag is empty</p>
                <p className="text-sm text-fg-subtle">Discover something you'll love.</p>
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="btn-brand rounded-full px-6 py-2.5 text-sm font-bold"
                >
                  Start shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {lines.map(({ item, product }) => (
                    <motion.div
                      key={`${item.id}-${item.color ?? ""}-${item.size ?? ""}`}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-3 rounded-2xl border border-border p-3"
                    >
                      <Link
                        href={`/product/${product!.id}`}
                        onClick={() => setOpen(false)}
                        className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-lg"
                        style={{ background: `linear-gradient(135deg, ${product!.gradient[0]}, ${product!.gradient[1]})` }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product!.image}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                          onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="truncate text-sm font-semibold">{product!.name}</p>
                        <p className="text-xs text-fg-subtle">{product!.brand}</p>
                        <span className="mt-1 flex items-center gap-2 text-xs text-fg-subtle">
                          {item.size && <span>Size {item.size}</span>}
                          {item.color && (
                            <span className="inline-flex items-center gap-1">
                              <span className="inline-block h-3 w-3 rounded-full border" style={{ background: item.color }} />
                            </span>
                          )}
                        </span>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-border">
                            <button
                              aria-label="Decrease"
                              onClick={() => setQty(item.id, item.qty - 1, item.color, item.size)}
                              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-bg"
                            >
                              <Minus width={13} height={13} />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                            <button
                              aria-label="Increase"
                              onClick={() => setQty(item.id, item.qty + 1, item.color, item.size)}
                              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-bg"
                            >
                              <Plus width={13} height={13} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold">
                            {formatPrice(product!.price * item.qty)}
                          </span>
                        </div>
                      </div>
                      <button
                        aria-label="Remove"
                        onClick={() => removeFromCart(item.id, item.color, item.size)}
                        className="self-start text-fg-subtle transition hover:text-fg"
                      >
                        <Trash2 width={16} height={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>

                <div className="border-t border-border p-5">
                  {!freeShip && (
                    <div className="mb-3">
                      <div className="mb-1 flex justify-between text-xs text-fg-muted">
                        <span>Add {formatPrice(THRESHOLD - subtotal)} for free shipping</span>
                        <span>{Math.min(100, Math.round((subtotal / THRESHOLD) * 100))}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-bg">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2 transition-all"
                          style={{ width: `${Math.min(100, (subtotal / THRESHOLD) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-fg-muted">Subtotal</span>
                    <span className="text-xl font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={() => setOpen(false)}
                    className="btn-brand flex w-full items-center justify-center rounded-lg py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition hover:brightness-110"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
