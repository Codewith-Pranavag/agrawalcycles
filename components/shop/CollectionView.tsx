import { PageBanner } from "@/components/ui/PageBanner";
import { ProductListing } from "./ProductListing";
import type { Crumb } from "@/components/ui/Breadcrumb";
import type { Product } from "@/lib/types";

export function CollectionView({
  title,
  crumbs,
  products,
  image,
  intro,
}: {
  title: string;
  crumbs: Crumb[];
  products: Product[];
  image?: string;
  intro?: string;
}) {
  return (
    <main>
      <PageBanner title={title} crumbs={crumbs} image={image} />
      {intro && (
        <div className="container-pw pt-12">
          <p className="max-w-3xl text-lg leading-relaxed text-body">{intro}</p>
        </div>
      )}
      <ProductListing products={products} />
    </main>
  );
}
