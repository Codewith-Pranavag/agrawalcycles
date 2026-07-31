"use client";

import Image from "next/image";
import Link from "next/link";
import { X, GitCompare, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { EmptyState } from "@/components/ui/EmptyState";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { useCompare } from "@/store/compare";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/useHydrated";
import { CATALOG } from "@/lib/catalog";

const ROWS: { label: string; get: (p: (typeof CATALOG)[number]) => string }[] = [
  { label: "Brand", get: (p) => p.brand },
  { label: "Category", get: (p) => p.category },
  { label: "Rating", get: (p) => `${p.rating} / 5` },
  { label: "Availability", get: (p) => (p.stock > 0 ? "In Stock" : "Out of Stock") },
  { label: "Frame Material", get: (p) => p.specs.find((s) => s.label === "Frame Material")?.value ?? "—" },
  { label: "Wheel Size", get: (p) => p.wheelSize ?? "—" },
  { label: "Warranty", get: () => "2 Years" },
];

export default function ComparePage() {
  const ids = useCompare((s) => s.ids);
  const remove = useCompare((s) => s.remove);
  const add = useCart((s) => s.add);
  const hydrated = useHydrated();
  const products = CATALOG.filter((p) => ids.includes(p.id));

  return (
    <main>
      <PageBanner
        title="Compare Products"
        crumbs={[{ label: "Home", href: "/" }, { label: "Compare" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        {!hydrated ? null : products.length === 0 ? (
          <EmptyState
            icon={<GitCompare className="h-9 w-9" />}
            title="No products to compare"
            message="Add products to compare their features side by side."
            actionLabel="Browse Products"
            actionHref="/shop"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className="w-40" />
                  {products.map((p) => (
                    <th key={p.id} className="p-4 align-top">
                      <div className="relative">
                        <button
                          aria-label="Remove"
                          onClick={() => remove(p.id)}
                          className="absolute right-0 top-0 z-10 grid h-7 w-7 place-items-center rounded-full bg-surface text-ink hover:bg-brand hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <Link href={`/product/${p.slug}`}>
                          <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-md bg-surface">
                            <Image src={p.image} alt={p.name} fill sizes="160px" className="object-cover p-2" />
                          </div>
                          <p className="mt-3 line-clamp-2 text-center font-display font-semibold text-ink">
                            {p.name}
                          </p>
                        </Link>
                        <p className="mt-1 text-center font-display text-lg font-bold text-brand">
                          {formatPrice(p.price)}
                        </p>
                        <div className="mt-1 flex justify-center">
                          <StarRating rating={p.rating} />
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm">
                {ROWS.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-surface" : ""}>
                    <td className="p-4 font-display font-semibold text-ink">{row.label}</td>
                    {products.map((p) => (
                      <td key={p.id} className="p-4 text-center text-body">
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td />
                  {products.map((p) => (
                    <td key={p.id} className="p-4 text-center">
                      <Button
                        size="sm"
                        onClick={() => {
                          add(p);
                          toast.success("Added to cart");
                        }}
                      >
                        <ShoppingCart className="h-4 w-4" /> Add
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
