import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getProductsByCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Lights, locks, bells and gear to complete your setup.",
};

export default function AccessoriesPage() {
  return (
    <CollectionView
      title="Accessories"
      crumbs={[{ label: "Home", href: "/" }, { label: "Accessories" }]}
      products={getProductsByCategory("accessories")}
      intro="Everything you need to complete your ride — from lights and locks to pumps and bags."
    />
  );
}
