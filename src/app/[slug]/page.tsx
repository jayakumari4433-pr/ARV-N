import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getInfoPage, infoPages } from "@/lib/pages";
import ContactForm from "@/components/ContactForm";

export function generateStaticParams() {
  return infoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getInfoPage(slug);
  if (!page) return { title: "ARVÉN" };
  return { title: page.title, description: page.intro };
}

export default async function InfoPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getInfoPage(slug);
  if (!page) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <nav className="mb-8 flex items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        <span className="font-semibold text-fg">{page.title}</span>
      </nav>

      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-subtle">{page.eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-medium md:text-5xl">{page.title}</h1>
        <p className="mt-4 max-w-xl text-lg text-fg-muted">{page.intro}</p>
      </header>

      <div className="mt-10 space-y-10">
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-serif text-xl font-medium">{s.heading}</h2>
            <div className="mt-3 space-y-3">
              {s.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-fg-muted">{p}</p>
              ))}
            </div>
          </section>
        ))}

        {page.contact && (
          <section>
            <h2 className="mb-4 font-serif text-xl font-medium">Send us a message</h2>
            <ContactForm />
          </section>
        )}
      </div>
    </div>
  );
}
