"use client";

import { useEffect } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { useRecentlyViewed } from "@/store/recentlyViewed";
import { useHydrated } from "@/hooks/useHydrated";
import { CATALOG } from "@/lib/catalog";

export function RecentlyViewed({ currentId }: { currentId?: number }) {
  const ids = useRecentlyViewed((s) => s.ids);
  const record = useRecentlyViewed((s) => s.add);
  const hydrated = useHydrated();

  useEffect(() => {
    if (currentId) record(currentId);
  }, [currentId, record]);

  if (!hydrated) return null;
  const products = ids
    .filter((id) => id !== currentId)
    .map((id) => CATALOG.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4) as (typeof CATALOG)[number][];

  if (!products.length) return null;

  return (
    <section className="section bg-surface">
      <div className="container-pw">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-brand" />
          <h2 className="font-display text-3xl font-extrabold text-ink">
            Recently Viewed
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
