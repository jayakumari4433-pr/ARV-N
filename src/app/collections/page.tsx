import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/lib/data";

export const metadata: Metadata = {
  title: "Collections",
  description: "Curated edits from ARVÉN — essentials, new arrivals, tailoring, knitwear and more.",
};

const collectionImg: Record<string, string> = {
  essentials: "1521572163474-6864f9cf17ab",
  "new-arrivals": "1595777457583-95e059d581b8",
  "the-olive-edit": "1490481651871-ab68de25d43d",
  tailoring: "1596755094514-f87e34085b2c",
  knitwear: "1434389677669-e08b4cac3105",
};
const cImg = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&h=1100&q=75`;

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <header className="mx-auto max-w-2xl py-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">ARVÉN</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">The Collections</h1>
        <p className="mt-3 text-fg-muted">
          Considered edits for considered dressing — curated by our studio.
        </p>
      </header>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {collections.map((col, i) => (
          <Link
            key={col.slug}
            href={`/collections/${col.slug}`}
            className={`group relative flex items-end overflow-hidden rounded-2xl ${
              i === 0 ? "md:col-span-2 md:h-[28rem]" : "h-80"
            }`}
            style={{ background: `linear-gradient(140deg, ${col.gradient[0]}, ${col.gradient[1]})` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cImg(collectionImg[col.slug] ?? "1521572163474-6864f9cf17ab")}
              alt={col.name}
              className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative p-7 text-white">
              <h2 className="font-serif text-3xl font-semibold">{col.name}</h2>
              <p className="mt-1 max-w-md text-sm text-white/85">{col.blurb}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                Shop the edit →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
