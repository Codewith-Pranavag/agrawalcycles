import { Suspense } from "react";
import { SearchView } from "@/components/search/SearchView";

export const metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <main>
      <Suspense fallback={<div className="container-pw py-32 text-center text-muted">Loading…</div>}>
        <SearchView />
      </Suspense>
    </main>
  );
}
