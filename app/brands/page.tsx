import type { Metadata } from "next";
import Link from "next/link";
import { Bike } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ALL_BRANDS, CATALOG } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Our Brands",
  description: "Explore the premium bicycle brands stocked at Agrawal Cycles.",
};

export default function BrandsPage() {
  return (
    <main>
      <PageBanner
        title="Our Brands"
        crumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {ALL_BRANDS.map((brand) => {
            const count = CATALOG.filter((p) => p.brand === brand).length;
            return (
              <Link
                key={brand}
                href={`/search?q=${encodeURIComponent(brand)}`}
                className="group flex flex-col items-center justify-center gap-3 rounded-lg border border-line p-8 text-center transition-all hover:border-brand hover:shadow-card"
              >
                <Bike className="h-10 w-10 text-[#b3b3b3] transition-colors group-hover:text-brand" strokeWidth={1.5} />
                <span className="font-display text-xl font-bold text-ink">{brand}</span>
                <span className="text-sm text-muted">{count} products</span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
