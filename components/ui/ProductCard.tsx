"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, BarChart2, Eye, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { cn, formatPrice } from "@/lib/utils";
import { StarRating } from "./StarRating";
import { Countdown } from "./Countdown";
import { ProductBadge } from "./Badge";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useCompare } from "@/store/compare";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (p: Product) => void;
}) {
  const { name, slug, price, oldPrice, rating, image, badge, dealDays, stock } =
    product;
  const href = `/product/${slug}`;

  const addToCart = useCart((s) => s.add);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleCompare = useCompare((s) => s.toggle);

  const outOfStock = stock === 0 || badge?.type === "oos";

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-surface">
        <Link href={href} aria-label={name}>
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width:640px) 50vw, 25vw"
            className="object-cover p-2 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {badge && (
          <div className="absolute left-3 top-3 z-10">
            <ProductBadge badge={badge} />
          </div>
        )}

        <div className="absolute right-3 top-3 z-10 flex gap-2 opacity-0 transition-all duration-300 [transform:translateY(-8px)] group-hover:translate-y-0 group-hover:opacity-100">
          <button
            aria-label="Add to wishlist"
            onClick={() => {
              toggleWishlist(product.id);
              toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
            className={cn(
              "grid h-9 w-9 place-items-center rounded-md shadow-icon transition-colors duration-200",
              wished ? "bg-brand text-white" : "bg-white text-ink hover:bg-brand hover:text-white"
            )}
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.9} fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            aria-label="Add to compare"
            onClick={() => {
              toggleCompare(product.id);
              toast.success("Updated compare list");
            }}
            className="grid h-9 w-9 place-items-center rounded-md bg-white text-ink shadow-icon transition-colors duration-200 hover:bg-brand hover:text-white"
          >
            <BarChart2 className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>
          <button
            aria-label="Quick view"
            onClick={() => onQuickView?.(product)}
            className="grid h-9 w-9 place-items-center rounded-md bg-white text-ink shadow-icon transition-colors duration-200 hover:bg-brand hover:text-white"
          >
            <Eye className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>
          <button
            aria-label="Add to cart"
            disabled={outOfStock}
            onClick={() => {
              addToCart(product);
              toast.success(`${name} added to cart`);
            }}
            className="grid h-9 w-9 place-items-center rounded-md bg-white text-ink shadow-icon transition-colors duration-200 hover:bg-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>
        </div>

        {dealDays && <Countdown days={dealDays} />}
      </div>

      <div className="pt-4">
        <Link
          href={href}
          className="line-clamp-2 font-display text-[17px] font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-brand"
        >
          {name}
        </Link>
        <div className="mt-2.5">
          <StarRating rating={rating} />
        </div>
        <div className="mt-2 flex items-center gap-2">
          {oldPrice && (
            <span className="text-[15px] text-muted line-through">
              {formatPrice(oldPrice)}
            </span>
          )}
          <span className="font-display text-lg font-bold text-brand">
            {formatPrice(price)}
          </span>
        </div>
      </div>
    </div>
  );
}
