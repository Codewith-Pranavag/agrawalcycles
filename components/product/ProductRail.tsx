import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

export function ProductRail({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  if (!products.length) return null;
  return (
    <section className="section">
      <div className="container-pw">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-brand" />
          <h2 className="font-display text-3xl font-extrabold text-ink">{title}</h2>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
