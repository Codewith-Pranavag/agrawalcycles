import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getOnSale } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Clearance",
  description: "Final reductions — end-of-line bikes and gear at clearance prices.",
};

export default function ClearancePage() {
  return (
    <CollectionView
      title="Clearance"
      crumbs={[{ label: "Home", href: "/" }, { label: "Clearance" }]}
      products={getOnSale()}
      intro="End-of-line and last-chance products at their lowest prices. Once they're gone, they're gone."
    />
  );
}
