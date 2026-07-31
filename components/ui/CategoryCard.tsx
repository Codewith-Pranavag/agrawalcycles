import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-md"
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-sm font-medium text-white/80">{category.count} Products</p>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">
          {category.name}
        </h3>
        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          Shop Now <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
