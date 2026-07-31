import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { CATEGORIES } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All Categories",
  description: "Browse all Agrawal Cycles bicycle categories.",
};

export default function CategoriesPage() {
  return (
    <main>
      <PageBanner
        title="All Categories"
        crumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </div>
    </main>
  );
}
