import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-fg-muted">
          Loading results…
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
