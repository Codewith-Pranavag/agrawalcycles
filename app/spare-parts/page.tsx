import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getProductsByCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Spare Parts",
  description: "Genuine spare parts to keep your bike running like new.",
};

export default function SparePartsPage() {
  return (
    <CollectionView
      title="Spare Parts"
      crumbs={[{ label: "Home", href: "/" }, { label: "Spare Parts" }]}
      products={getProductsByCategory("spare-parts")}
      intro="Genuine components and spares to maintain, repair and upgrade your bicycle."
    />
  );
}
