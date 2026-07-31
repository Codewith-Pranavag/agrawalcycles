"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, LayoutGrid, List, X } from "lucide-react";
import { CATEGORIES, ALL_BRANDS } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductListItem } from "./ProductListItem";
import { FilterSidebar } from "./FilterSidebar";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { QuickView } from "@/components/product/QuickView";
import { SORT_OPTIONS, type FilterState, type Facets, type SortValue } from "./filter-types";
import { SearchX } from "lucide-react";

const PER_PAGE = 9;

const COLOR_MAP: Record<string, string> = {
  "Matte Black": "#1c1c1c",
  "Racing Red": "#E22637",
  "Ocean Blue": "#2563EB",
  "Forest Green": "#15803D",
};

function buildFacets(products: Product[]): Facets {
  const prices = products.map((p) => p.price);
  const min = Math.floor(Math.min(...prices, 0));
  const max = Math.ceil(Math.max(...prices, 100));
  const catSlugs = new Set(products.map((p) => p.categorySlug));
  const brands = new Set(products.map((p) => p.brand));
  const colors = new Set<string>();
  const sizes = new Set<string>();
  products.forEach((p) => {
    p.colors?.forEach((c) => colors.add(c.name));
    p.sizes?.forEach((s) => sizes.add(s));
  });
  return {
    categories: CATEGORIES.filter((c) => catSlugs.has(c.slug)).map((c) => ({
      slug: c.slug,
      name: c.name,
    })),
    brands: ALL_BRANDS.filter((b) => brands.has(b)),
    colors: [...colors].map((name) => ({ name, hex: COLOR_MAP[name] ?? "#999" })),
    sizes: [...sizes],
    priceBounds: [min, max],
  };
}

export function ProductListing({
  products,
  emptyMessage = "No products match your filters.",
}: {
  products: Product[];
  emptyMessage?: string;
}) {
  const facets = useMemo(() => buildFacets(products), [products]);
  const initial: FilterState = {
    categories: [],
    brands: [],
    colors: [],
    sizes: [],
    minPrice: facets.priceBounds[0],
    maxPrice: facets.priceBounds[1],
    rating: 0,
    inStock: false,
    onSale: false,
  };

  const [state, setStateRaw] = useState<FilterState>(initial);
  const [sort, setSort] = useState<SortValue>("relevance");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const setState = (updater: (s: FilterState) => FilterState) => {
    setStateRaw(updater);
    setPage(1);
  };
  const clear = () => {
    setStateRaw(initial);
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (state.categories.length && !state.categories.includes(p.categorySlug))
        return false;
      if (state.brands.length && !state.brands.includes(p.brand)) return false;
      if (state.colors.length && !p.colors?.some((c) => state.colors.includes(c.name)))
        return false;
      if (state.sizes.length && !p.sizes?.some((s) => state.sizes.includes(s)))
        return false;
      if (p.price > state.maxPrice) return false;
      if (state.rating && p.rating < state.rating) return false;
      if (state.inStock && p.stock === 0) return false;
      if (state.onSale && !p.onSale) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
    }
    return list;
  }, [products, state, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="container-pw py-14 lg:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
        {/* desktop sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar facets={facets} state={state} setState={setState} onClear={clear} />
        </div>

        <div>
          {/* toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileFilters(true)}
                className="flex items-center gap-2 border border-line px-4 py-2.5 text-sm font-medium text-ink lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
              <p className="text-sm text-body">
                Showing <span className="font-semibold text-ink">{filtered.length}</span>{" "}
                products
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-1 sm:flex">
                <button
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={cn(
                    "grid h-10 w-10 place-items-center border transition-colors",
                    view === "grid" ? "border-brand bg-brand text-white" : "border-line text-ink"
                  )}
                >
                  <LayoutGrid className="h-5 w-5" />
                </button>
                <button
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={cn(
                    "grid h-10 w-10 place-items-center border transition-colors",
                    view === "list" ? "border-brand bg-brand text-white" : "border-line text-ink"
                  )}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-body">Sort by:</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortValue)}
                  className="border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* results */}
          {paged.length === 0 ? (
            <EmptyState
              icon={<SearchX className="h-9 w-9" />}
              title="No products found"
              message={emptyMessage}
              actionLabel="Clear Filters"
              actionHref="#"
            />
          ) : view === "grid" ? (
            <motion.div
              layout
              className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3"
            >
              {paged.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard product={p} onQuickView={setQuickView} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="space-y-6">
              {paged.map((p) => (
                <ProductListItem key={p.id} product={p} onQuickView={setQuickView} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>

      {/* mobile filter drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[75] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold">Filters</span>
              <button aria-label="Close filters" onClick={() => setMobileFilters(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>
            <FilterSidebar facets={facets} state={state} setState={setState} onClear={clear} />
          </div>
        </div>
      )}

      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
