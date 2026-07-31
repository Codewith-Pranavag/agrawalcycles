import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getProductsByCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Helmets",
  description: "Certified, comfortable helmets to protect every ride.",
};

export default function HelmetsPage() {
  return (
    <CollectionView
      title="Helmets"
      crumbs={[{ label: "Home", href: "/" }, { label: "Helmets" }]}
      products={getProductsByCategory("helmets")}
      intro="Safety-certified helmets engineered for protection, ventilation and all-day comfort."
    />
  );
}
