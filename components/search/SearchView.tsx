"use client";

import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProductListing } from "@/components/shop/ProductListing";
import { EmptyState } from "@/components/ui/EmptyState";
import { CATALOG } from "@/lib/catalog";

export function SearchView() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const query = q.toLowerCase();

  const results = query
    ? CATALOG.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      )
    : [];

  return (
    <>
      <PageBanner
        title={q ? `Search: "${q}"` : "Search"}
        crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      {results.length > 0 ? (
        <>
          <div className="container-pw pt-10">
            <p className="text-body">
              Found <span className="font-semibold text-ink">{results.length}</span>{" "}
              results for &ldquo;{q}&rdquo;
            </p>
          </div>
          <ProductListing products={results} />
        </>
      ) : (
        <div className="container-pw py-14">
          <EmptyState
            icon={<SearchX className="h-9 w-9" />}
            title="No results found"
            message={
              q
                ? `We couldn't find anything for "${q}". Try a different search term.`
                : "Type a search term to find products."
            }
            actionLabel="Browse All Products"
            actionHref="/shop"
          />
        </div>
      )}
    </>
  );
}
