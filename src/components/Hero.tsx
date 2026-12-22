"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const img = (id: string, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-2">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle"
          >
            Contemporary Clothing
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="mt-4 text-5xl leading-[1.02] tracking-tight md:text-7xl"
          >
            Everyday,
            <br />
            <span className="italic text-brand-2">Elevated.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mt-5 max-w-md text-lg text-fg-muted"
          >
            Timeless styles for modern lives. Thoughtfully made staples for men and women —
            designed to be worn your own way.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.19 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/collections"
              className="btn-brand group inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition hover:brightness-110"
            >
              Shop the Collection
              <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/category/women"
              className="inline-flex items-center gap-2 rounded-lg border border-fg/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition hover:border-fg"
            >
              Women
            </Link>
            <Link
              href="/category/men"
              className="inline-flex items-center gap-2 rounded-lg border border-fg/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition hover:border-fg"
            >
              Men
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle"
          >
            <span>Responsibly made</span>
            <span>Free shipping over $150</span>
            <span>30-day returns</span>
          </motion.div>
        </div>

        {/* Editorial image collage */}
        <div className="order-1 lg:order-2">
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="relative mt-8 overflow-hidden rounded-xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("1490481651871-ab68de25d43d")}
                alt="ARVÉN menswear"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.12 }}
              className="relative overflow-hidden rounded-xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("1483985988355-763728e1935b")}
                alt="ARVÉN womenswear"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
