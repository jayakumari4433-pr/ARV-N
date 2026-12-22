import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articleImage, articles, getArticle } from "@/lib/journal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Journal" };
  return { title: a.title, description: a.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-6 flex items-center gap-2 text-sm text-fg-subtle">
        <Link href="/" className="transition hover:text-brand">Home</Link>
        <span>/</span>
        <Link href="/journal" className="transition hover:text-brand">Journal</Link>
      </nav>

      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle">
          {a.category} · {a.date} · {a.readTime}
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium leading-tight md:text-5xl">
          {a.title}
        </h1>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={articleImage(a.image)} alt={a.title} className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <div className="mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-fg-muted">
        <p className="font-serif text-2xl leading-snug text-fg">{a.excerpt}</p>
        {a.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-10">
        <h2 className="mb-6 font-serif text-2xl font-medium">More from the Journal</h2>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
          {more.map((m) => (
            <Link key={m.slug} href={`/journal/${m.slug}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={articleImage(m.image)}
                  alt={m.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-serif text-base font-medium transition group-hover:text-fg-muted">
                {m.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
