import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getFeatured } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Featured Products",
  description: "Hand-picked highlights from the Agrawal Cycles range.",
};

export default function FeaturedPage() {
  return (
    <CollectionView
      title="Featured Products"
      crumbs={[{ label: "Home", href: "/" }, { label: "Featured Products" }]}
      products={getFeatured()}
      intro="A curated selection of standout bikes and gear our team is excited about right now."
    />
  );
}
