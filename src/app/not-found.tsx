import Link from "next/link";
import { categories } from "@/lib/data";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-lg place-items-center gap-5 px-4 py-24 text-center">
      <p className="text-8xl font-black text-gradient">404</p>
      <h1 className="text-2xl font-black">This page wandered off</h1>
      <p className="text-fg-muted">
        We couldn't find what you're looking for — but there's plenty more to explore.
      </p>
      <Link href="/" className="btn-brand rounded-full px-6 py-3 text-sm font-bold">
        Back to home
      </Link>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {categories.slice(0, 5).map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="rounded-full border border-border px-3 py-1.5 text-sm font-medium text-fg-muted transition hover:border-brand hover:text-brand"
          >
            {c.emoji} {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
