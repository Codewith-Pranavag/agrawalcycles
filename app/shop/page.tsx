import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop All Bikes & Gear",
  description: "Browse the full Agrawal Cycles range of bikes, parts and accessories.",
};

export default function ShopPage() {
  return (
    <CollectionView
      title="Shop"
      crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      products={getAllProducts()}
      intro="Explore our complete collection of premium bicycles, components and accessories — curated for riders of every discipline."
    />
  );
}
