"use client";

import { Heart } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/useHydrated";
import { CATALOG } from "@/lib/catalog";

export default function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();
  const products = CATALOG.filter((p) => ids.includes(p.id));

  return (
    <main>
      <PageBanner
        title="My Wishlist"
        crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        {!hydrated ? null : products.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-9 w-9" />}
            title="Your wishlist is empty"
            message="Save your favourite products here so you can find them later."
            actionLabel="Explore Products"
            actionHref="/shop"
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
