import type { Metadata } from "next";
import { CollectionView } from "@/components/shop/CollectionView";
import { getOnSale } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Sale",
  description: "Save big on bikes, parts and accessories.",
};

export default function SalePage() {
  return (
    <CollectionView
      title="Sale"
      crumbs={[{ label: "Home", href: "/" }, { label: "Sale" }]}
      products={getOnSale()}
      image="https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=1920&q=80"
      intro="Limited-time reductions across our range — grab a deal while stocks last."
    />
  );
}
