import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Find your fit — ARVÉN measurements for tops and bottoms, plus how to measure.",
};

const tops = {
  cols: ["Size", "Chest (in)", "Waist (in)", "Length (in)"],
  rows: [
    ["XS", "34–36", "28–30", "27"],
    ["S", "36–38", "30–32", "28"],
    ["M", "38–40", "32–34", "29"],
    ["L", "41–43", "35–37", "30"],
    ["XL", "44–46", "38–40", "31"],
    ["XXL", "47–49", "41–43", "32"],
  ],
};

const bottoms = {
  cols: ["Size", "Waist (in)", "Hip (in)", "Inseam (in)"],
  rows: [
    ["XS", "28–29", "35–36", "30"],
    ["S", "30–31", "37–38", "30"],
    ["M", "32–33", "39–40", "31"],
    ["L", "34–35", "41–42", "31"],
    ["XL", "36–38", "43–45", "32"],
    ["XXL", "39–41", "46–48", "32"],
  ],
};

const measure = [
  { label: "Chest", text: "Measure around the fullest part of your chest, keeping the tape level and relaxed." },
  { label: "Waist", text: "Measure around your natural waistline — the narrowest part of your torso." },
  { label: "Hip", text: "Measure around the fullest part of your hips, standing with feet together." },
  { label: "Inseam", text: "Measure from the top of your inner thigh down to your ankle." },
];

function Table({ data }: { data: { cols: string[]; rows: string[][] } }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[520px] text-sm">
        <thead>
          <tr className="bg-bg-elevated text-left">
            {data.cols.map((c) => (
              <th key={c} className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i} className="border-t border-border">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 ${j === 0 ? "font-semibold text-fg" : "text-fg-muted"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 md:py-20">
      <nav className="mb-8 flex items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        <span className="font-semibold text-fg">Size Guide</span>
      </nav>

      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">Find Your Fit</p>
        <h1 className="mt-3 font-serif text-4xl font-medium md:text-5xl">Size Guide</h1>
        <p className="mt-4 max-w-xl text-lg text-fg-muted">
          Our pieces are designed for a considered, true-to-size fit. If you're between sizes, we
          recommend sizing up for a relaxed look.
        </p>
      </header>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-medium">Tops</h2>
        <p className="mt-1 mb-4 text-sm text-fg-muted">T-shirts, shirts, knitwear & outerwear.</p>
        <Table data={tops} />
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-medium">Bottoms</h2>
        <p className="mt-1 mb-4 text-sm text-fg-muted">Trousers, chinos & denim.</p>
        <Table data={bottoms} />
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl font-medium">How to measure</h2>
        <p className="mt-1 text-sm text-fg-muted">
          Use a soft tape measure and keep it level. For the best fit, measure over light clothing.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {measure.map((m) => (
            <div key={m.label} className="rounded-xl border border-border p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em]">{m.label}</h3>
              <p className="mt-1.5 text-sm text-fg-muted">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-2xl bg-[#222522] p-8 text-[#f1ede5] md:p-10">
        <h2 className="font-serif text-2xl font-medium">Still unsure?</h2>
        <p className="mt-2 max-w-md text-sm text-[#b5afa1]">
          Our team is happy to help you find the right fit. Reach out and we'll point you in the
          right direction.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex rounded-lg bg-[#f1ede5] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#222522] transition hover:bg-white"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
