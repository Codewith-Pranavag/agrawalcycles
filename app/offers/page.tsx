import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getOnSale } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Special Offers",
  description: "Exclusive deals and bundle offers from Agrawal Cycles.",
};

export default function OffersPage() {
  return (
    <CollectionView
      title="Special Offers"
      crumbs={[{ label: "Home", href: "/" }, { label: "Offers" }]}
      products={getOnSale()}
      intro="Exclusive discounts and bundle deals you won't find anywhere else."
    />
  );
}
