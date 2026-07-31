import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getProductsByCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Rider Apparel",
  description: "Jerseys, shorts and gloves designed for performance and comfort.",
};

export default function ApparelPage() {
  return (
    <CollectionView
      title="Rider Apparel"
      crumbs={[{ label: "Home", href: "/" }, { label: "Apparel" }]}
      products={getProductsByCategory("apparel")}
      intro="Performance cycling wear built for comfort, breathability and freedom of movement."
    />
  );
}
