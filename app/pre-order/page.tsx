import type { Metadata } from "next";
import Image from "next/image";
import { Check, Truck, Star } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { ProductRail } from "@/components/product/ProductRail";
import { formatPrice } from "@/lib/utils";
import { getNewArrivals, getFeatured } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Pre-Order",
  description: "Reserve the latest bikes before they arrive.",
};

const HIGHLIGHTS = [
  "Guaranteed first-batch allocation",
  "Exclusive pre-order pricing",
  "Free premium assembly",
  "Priority delivery on release",
];

export default function PreOrderPage() {
  const upcoming = getNewArrivals()[0] ?? getFeatured()[0];

  return (
    <main>
      <PageBanner
        title="Pre-Order"
        crumbs={[{ label: "Home", href: "/" }, { label: "Pre-Order" }]}
      />
      <section className="section">
        <div className="container-pw grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-surface">
            <Image src={upcoming.image} alt={upcoming.name} fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover p-6" />
            <span className="absolute left-5 top-5 rounded bg-brand px-3 py-1.5 text-sm font-bold uppercase text-white">
              Pre-Order
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1 text-brand">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
              ))}
              <span className="ml-2 text-sm text-muted">Releasing next month</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-ink">
              {upcoming.name}
            </h1>
            <p className="mt-4 text-body">{upcoming.description}</p>
            <p className="mt-6 font-display text-4xl font-bold text-brand">
              {formatPrice(upcoming.price)}
            </p>
            <ul className="mt-6 space-y-2.5">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-3 text-body">
                  <Check className="h-5 w-5 text-brand" /> {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg">Pre-Order Now</Button>
              <Button href={`/product/${upcoming.slug}`} variant="outline" size="lg">
                View Details
              </Button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Truck className="h-4 w-4" /> Ships as soon as it&apos;s released — no charge until dispatch.
            </p>
          </div>
        </div>
      </section>

      <ProductRail title="More Coming Soon" products={getNewArrivals().slice(0, 4)} />
    </main>
  );
}
