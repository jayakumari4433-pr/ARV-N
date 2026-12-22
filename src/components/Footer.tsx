import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CopyrightYear from "./CopyrightYear";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Men", href: "/category/men" },
      { label: "Women", href: "/category/women" },
      { label: "Unisex", href: "/category/unisex" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping", href: "/shipping" },
      { label: "Returns & exchanges", href: "/returns" },
      { label: "Size guide", href: "/size-guide" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ARVÉN", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Journal", href: "/journal" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#222522] text-[#f1ede5]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Newsletter */}
        <div className="flex flex-col gap-6 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <h3 className="font-serif text-3xl font-medium">Join the ARVÉN community</h3>
            <p className="mt-2 text-sm text-[#b5afa1]">
              New arrivals, private previews, and 10% off your first order.
            </p>
          </div>
          <form className="flex w-full max-w-sm items-center border-b border-white/30 pb-1 focus-within:border-white">
            <input
              type="email"
              required
              placeholder="Email address"
              className="w-full bg-transparent py-2 text-sm text-[#f1ede5] outline-none placeholder:text-[#8a8577]"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#f1ede5] transition hover:bg-white/10"
            >
              <ArrowRight width={18} height={18} />
            </button>
          </form>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/40 font-serif text-lg leading-none">
                V
              </span>
              <span className="font-serif text-xl tracking-[0.26em]">ARVÉN</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b5afa1]">
              A contemporary clothing label for men and women — modern style, everyday comfort and
              timeless design at an accessible premium.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a8577]">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-[#d8d3c7] transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#8a8577] md:flex-row">
          <p className="uppercase tracking-[0.14em]">
            © <CopyrightYear /> ARVÉN — Wear your own way
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
            <span className="font-mono tracking-wider text-[#6f6a5d]">VISA · MC · AMEX · PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
