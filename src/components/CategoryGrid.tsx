"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/lib/data";

const IMG: Record<string, string> = {
  men: "1490481651871-ab68de25d43d",
  women: "1485968579580-b6d095142e6e",
  unisex: "1618354691373-d851c5c3a990",
};

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&h=1000&q=75`;

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {categories.map((c, i) => (
        <motion.div
          key={c.slug}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: Math.min(i * 0.08, 0.4) }}
        >
          <Link
            href={`/category/${c.slug}`}
            className="group relative flex h-[26rem] items-end overflow-hidden rounded-xl"
            style={{ background: `linear-gradient(140deg, ${c.gradient[0]}, ${c.gradient[1]})` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img(IMG[c.slug] ?? "1490481651871-ab68de25d43d")}
              alt={c.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="relative p-6 text-white">
              <h3 className="font-serif text-3xl font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-white/85">{c.tagline}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                Shop {c.name}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
