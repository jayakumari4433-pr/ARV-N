import Link from "next/link";
import { bestsellers, collections, newArrivals } from "@/lib/data";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductRail from "@/components/ProductRail";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const collectionImg: Record<string, string> = {
  essentials: "1521572163474-6864f9cf17ab",
  "new-arrivals": "1595777457583-95e059d581b8",
  "the-olive-edit": "1490481651871-ab68de25d43d",
  tailoring: "1596755094514-f87e34085b2c",
  knitwear: "1434389677669-e08b4cac3105",
};
const cImg = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&h=800&q=75`;

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16">
        {/* Shop by category */}
        <section>
          <SectionHeader eyebrow="The Wardrobe" title="Shop by category" subtitle="Men · Women · Unisex" />
          <CategoryGrid />
        </section>

        {/* Essentials banner */}
        <Reveal>
          <section
            className="relative overflow-hidden rounded-2xl"
            style={{ background: "linear-gradient(120deg, #2b2e29, #3f4239)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&h=600&q=75"
              alt="The Essentials Collection"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="relative grid gap-6 p-10 md:grid-cols-2 md:items-center md:p-16">
              <div className="text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                  The Collection
                </p>
                <h2 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">
                  The Essentials
                </h2>
                <p className="mt-3 max-w-md text-white/85">
                  Versatile pieces for everyday wear — the considered core of a modern wardrobe,
                  made to last.
                </p>
                <Link
                  href="/collections/essentials"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f1ede5] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#222522] transition hover:bg-white"
                >
                  Shop Now →
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        {/* New arrivals */}
        <section>
          <SectionHeader eyebrow="Just In" title="New Arrivals" subtitle="The latest additions to the wardrobe" href="/collections/new-arrivals" />
          <ProductRail products={newArrivals} />
        </section>

        {/* Shop the collections */}
        <section>
          <SectionHeader eyebrow="Edits" title="Shop the Collections" subtitle="Curated edits, considered pieces" href="/collections" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {collections.map((col) => (
              <Reveal key={col.slug}>
                <Link
                  href={`/collections/${col.slug}`}
                  className="group relative flex h-56 items-end overflow-hidden rounded-xl"
                  style={{ background: `linear-gradient(140deg, ${col.gradient[0]}, ${col.gradient[1]})` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cImg(collectionImg[col.slug] ?? "1521572163474-6864f9cf17ab")}
                    alt={col.name}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <h3 className="relative p-4 font-serif text-lg font-semibold text-white">{col.name}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Bestsellers */}
        <section>
          <SectionHeader eyebrow="Bestsellers" title="Most Loved" subtitle="Pieces our community keeps coming back to" href="/collections/essentials" />
          <ProductRail products={bestsellers} />
        </section>

        {/* Brand story — editorial split */}
        <Reveal>
          <section className="grid items-stretch gap-8 overflow-hidden lg:grid-cols-2">
            <div className="relative min-h-[22rem] overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=1000&h=1100&q=75"
                alt="ARVÉN craftsmanship"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fg-subtle">Our Philosophy</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
                Designed to be worn, washed, and loved for years.
              </h2>
              <p className="mt-4 max-w-md text-fg-muted">
                We obsess over the details most brands overlook — the weight of a fabric, the drape of
                a sleeve, the way a stitch holds. The result is clothing that feels considered, and
                lasts well beyond a single season.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  { title: "Considered design", text: "Designed in-house, clean lines." },
                  { title: "Made responsibly", text: "OEKO-TEX® certified fabrics." },
                  { title: "Built to last", text: "Better with age, not seasons." },
                ].map((b) => (
                  <div key={b.title} className="border-t border-border pt-3">
                    <h3 className="text-sm font-semibold">{b.title}</h3>
                    <p className="mt-1 text-xs text-fg-muted">{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Final CTA */}
        <Reveal>
          <section className="relative overflow-hidden rounded-2xl border border-border bg-bg-elevated p-12 text-center md:p-20">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">ARVÉN</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-semibold md:text-5xl">
              Timeless design, worn your own way.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-fg-muted">
              Complimentary shipping over $150 and a 30-day returns promise on everything.
            </p>
            <Link
              href="/collections"
              className="btn-brand mt-7 inline-flex rounded-lg px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] transition hover:brightness-110"
            >
              Explore the Collection →
            </Link>
          </section>
        </Reveal>
      </div>
    </>
  );
}
