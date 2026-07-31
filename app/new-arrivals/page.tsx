import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getNewArrivals, getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest bikes and gear to land at Agrawal Cycles.",
};

export default function NewArrivalsPage() {
  const products = getNewArrivals();
  return (
    <CollectionView
      title="New Arrivals"
      crumbs={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
      products={products.length ? products : getAllProducts().slice(0, 8)}
      intro="Fresh drops and the newest additions to our range — be the first to ride them."
    />
  );
}
