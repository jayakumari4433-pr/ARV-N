import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind ARVÉN — a contemporary clothing label built on considered design, responsible making, and clothes made to last.",
};

const img = (id: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

const values = [
  { title: "Considered design", text: "Every piece is designed in-house, refined through fit after fit until it feels effortless." },
  { title: "Made responsibly", text: "OEKO-TEX® certified fabrics and ethical manufacturing partners we know by name." },
  { title: "Built to last", text: "Premium materials and reinforced details, so your favourites stay your favourites." },
  { title: "For everyone", text: "Modern, versatile staples designed to be worn your own way — by anyone." },
];

const stats = [
  { n: "2024", l: "Founded" },
  { n: "100%", l: "OEKO-TEX® fabrics" },
  { n: "30-day", l: "Easy returns" },
  { n: "40k+", l: "Happy customers" },
];

// Behind-the-scenes gallery (placeholder imagery for now)
const gallery = [
  "1576871337622-98d48d1cf531",
  "1507680434567-5739c80be1ac",
  "1434389677669-e08b4cac3105",
  "1490481651871-ab68de25d43d",
  "1596755094514-f87e34085b2c",
  "1572804013309-59a88b7e92f1",
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 pt-16 text-center md:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">Our Story</p>
          <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-medium leading-[1.1] md:text-6xl">
            Considered clothing, made to be lived in.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fg-muted">
            ARVÉN is a contemporary clothing label for men and women — modern style, everyday
            comfort, and timeless design at an accessible premium.
          </p>
        </Reveal>
      </section>

      <Reveal>
        <div className="relative mx-auto mt-14 aspect-[16/7] max-w-7xl overflow-hidden px-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img("1441986300917-64674bd600d8", 1800, 800)}
            alt="Inside the ARVÉN studio"
            className="absolute inset-0 mx-4 h-full w-[calc(100%-2rem)] rounded-2xl object-cover"
          />
        </div>
      </Reveal>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img("1485968579580-b6d095142e6e", 900, 1100)}
                alt="ARVÉN garment"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fg-subtle">Why we exist</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
                We started ARVÉN to make fashion feel honest again.
              </h2>
              <div className="mt-5 space-y-4 text-fg-muted">
                <p>
                  Too much of fashion is built to be replaced — made quickly, worn briefly, and
                  forgotten. We wanted to build the opposite: a small, considered wardrobe of pieces
                  designed to be worn, washed, and loved for years.
                </p>
                <p>
                  Everything we make starts in-house, is refined through fit after fit, and is cut
                  from materials we're genuinely proud to put our name on. No noise, no shortcuts —
                  just clothes that quietly become your favourites.
                </p>
              </div>
              <blockquote className="mt-8 border-l-2 border-fg pl-5 font-serif text-xl italic text-fg">
                “Buy less, wear more, keep it longer.”
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-bg-elevated">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">What we stand for</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">Our values</h2>
            </div>
          </Reveal>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div>
                  <span className="font-serif text-2xl text-fg-subtle">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-xl font-medium">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">Behind the Scenes</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">Inside the studio</h2>
            </div>
            <p className="max-w-sm text-sm text-fg-muted">
              From first sketch to final stitch — a look at the people and process behind every
              ARVÉN piece.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((id, i) => (
            <Reveal key={id} delay={Math.min(i * 0.06, 0.3)}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img(id, 800, 1000)}
                  alt="ARVÉN behind the scenes"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="text-center">
                <p className="font-serif text-4xl font-medium md:text-5xl">{s.n}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                  {s.l}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founders */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fg-subtle">From the founders</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
                A note from the people behind ARVÉN.
              </h2>
              <div className="mt-5 space-y-4 text-fg-muted">
                <p>
                  We're a small, obsessive team who believe the clothes you wear every day deserve as
                  much care as the ones you save for special occasions.
                </p>
                <p>
                  Thank you for being part of our story. Every order helps us keep making things the
                  right way — and we don't take that for granted.
                </p>
              </div>
              <p className="mt-6 font-serif text-2xl italic">The ARVÉN team</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("1488161628813-04466f872be2", 700, 900)} alt="ARVÉN founder" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img("1487412720507-e7ab37603c6f", 700, 900)} alt="ARVÉN founder" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-[#222522] px-8 py-16 text-center text-[#f1ede5] md:px-16 md:py-20">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium md:text-4xl">
            Clothing designed to be worn your own way.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[#b5afa1]">
            Explore the collection and find the pieces you'll reach for again and again.
          </p>
          <Link
            href="/collections"
            className="mt-7 inline-flex rounded-lg bg-[#f1ede5] px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#222522] transition hover:bg-white"
          >
            Shop the Collection →
          </Link>
        </div>
      </section>
    </div>
  );
}
