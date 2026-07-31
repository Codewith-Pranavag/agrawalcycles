import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getBestSellers, getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Best Sellers",
  description: "Our most popular bikes and gear, loved by riders everywhere.",
};

export default function BestSellersPage() {
  const products = getBestSellers();
  return (
    <CollectionView
      title="Best Sellers"
      crumbs={[{ label: "Home", href: "/" }, { label: "Best Sellers" }]}
      products={products.length ? products : getAllProducts().slice(0, 8)}
      intro="Tried, tested and rider-approved — these are the products our community keeps coming back to."
    />
  );
}
