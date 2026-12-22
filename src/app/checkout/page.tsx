"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, CreditCard, Lock, Package, Truck } from "lucide-react";
import { productById } from "@/lib/data";
import { selectCartCount, useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const cart = useStore((s) => s.cart);
  const count = useStore(selectCartCount);
  const clearCart = useStore((s) => s.clearCart);
  const hydrated = useStore((s) => s.hydrated);

  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("LUM-000000");
  const [shipping, setShipping] = useState<"standard" | "express">("express");

  const lines = cart
    .map((c) => ({ item: c, product: productById.get(c.id) }))
    .filter((l) => l.product);
  const subtotal = lines.reduce((s, l) => s + l.product!.price * l.item.qty, 0);
  const freeShip = subtotal >= 150;
  const expressFee = shipping === "express" ? (freeShip ? 0 : 9.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax + expressFee;

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setOrderId("ARV-" + Math.floor(100000 + Math.random() * 900000));
    setPlaced(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald-500 text-white"
        >
          <Check width={48} height={48} strokeWidth={3} />
        </motion.div>
        <h1 className="mt-6 text-3xl font-black">Order confirmed! 🎉</h1>
        <p className="mt-2 text-fg-muted">
          Thanks for shopping with Lumora. A confirmation is on its way to your inbox.
        </p>
        <div className="card mt-6 p-5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-fg-muted">Order number</span>
            <span className="font-mono font-bold">{orderId}</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-fg-muted">Estimated delivery</span>
            <span className="font-bold">{shipping === "express" ? "2 days" : "5–7 days"}</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-fg-muted">Total paid</span>
            <span className="font-bold text-brand">{formatPrice(total)}</span>
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-brand rounded-full px-6 py-3 text-sm font-bold">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (hydrated && lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <span className="text-6xl">🛒</span>
        <h1 className="mt-4 text-2xl font-black">Your cart is empty</h1>
        <p className="mt-2 text-fg-muted">Add a few things before checking out.</p>
        <Link href="/" className="btn-brand mt-6 inline-flex rounded-full px-6 py-3 text-sm font-bold">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-black">Checkout</h1>

      <form onSubmit={placeOrder} className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left: forms */}
        <div className="space-y-6">
          {/* Contact & shipping */}
          <section className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Package width={18} height={18} className="text-brand" /> Shipping details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" placeholder="Jane Doe" required />
              <Field label="Email" type="email" placeholder="jane@email.com" required />
              <Field label="Address" placeholder="123 Market St" required className="sm:col-span-2" />
              <Field label="City" placeholder="San Francisco" required />
              <Field label="ZIP code" placeholder="94103" required />
            </div>
          </section>

          {/* Shipping method */}
          <section className="card p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <Truck width={18} height={18} className="text-brand" /> Delivery speed
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { key: "express" as const, title: "Express", sub: "2 days", price: freeShip ? "Free" : "+$9.99" },
                { key: "standard" as const, title: "Standard", sub: "5–7 days", price: "Free" },
              ].map((o) => (
                <button
                  type="button"
                  key={o.key}
                  onClick={() => setShipping(o.key)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                    shipping === o.key ? "border-brand bg-brand/5 ring-2 ring-ring/30" : "border-border hover:border-brand"
                  }`}
                >
                  <div>
                    <p className="font-bold">{o.title}</p>
                    <p className="text-sm text-fg-subtle">{o.sub}</p>
                  </div>
                  <span className="text-sm font-bold text-brand">{o.price}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Payment (demo) */}
          <section className="card p-6">
            <h2 className="mb-1 flex items-center gap-2 text-lg font-bold">
              <CreditCard width={18} height={18} className="text-brand" /> Payment
            </h2>
            <p className="mb-4 flex items-center gap-1.5 text-xs text-fg-subtle">
              <Lock width={12} height={12} /> Demo checkout — no real card is charged.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Card number" placeholder="4242 4242 4242 4242" className="sm:col-span-2" />
              <Field label="Expiry" placeholder="12/28" />
              <Field label="CVC" placeholder="123" />
            </div>
          </section>
        </div>

        {/* Right: summary */}
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-bold">Order summary ({count})</h2>
            <div className="mb-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {lines.map(({ item, product }) => (
                <div key={`${item.id}-${item.color ?? ""}-${item.size ?? ""}`} className="flex items-center gap-3">
                  <span
                    className="relative grid h-14 w-14 shrink-0 place-items-center rounded-lg"
                    style={{ background: `linear-gradient(135deg, ${product!.gradient[0]}, ${product!.gradient[1]})` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product!.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full rounded-lg object-cover"
                      onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
                    />
                    <span className="absolute -right-1.5 -top-1.5 z-10 grid h-5 min-w-5 place-items-center rounded-full bg-fg px-1 text-[10px] font-bold text-bg">
                      {item.qty}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{product!.name}</p>
                    <p className="text-xs text-fg-subtle">
                      {product!.brand}
                      {item.size ? ` · Size ${item.size}` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">{formatPrice(product!.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-border pt-4 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              <Row label="Shipping" value={expressFee > 0 ? formatPrice(expressFee) : "Free"} />
              <Row label="Tax (8%)" value={formatPrice(tax)} />
              <div className="flex items-center justify-between border-t border-border pt-3 text-lg font-black">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-brand mt-5 w-full rounded-full py-3.5 text-sm font-bold transition hover:brightness-110"
            >
              Place order · {formatPrice(total)}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-fg-subtle">
              <Lock width={12} height={12} /> Secure 256-bit encrypted checkout
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  className,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-fg-muted">
      <span>{label}</span>
      <span className="font-semibold text-fg">{value}</span>
    </div>
  );
}
