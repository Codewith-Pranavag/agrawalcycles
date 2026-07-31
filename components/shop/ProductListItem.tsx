"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { ProductBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import type { Product } from "@/lib/types";

export function ProductListItem({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (p: Product) => void;
}) {
  const add = useCart((s) => s.add);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const href = `/product/${product.slug}`;

  return (
    <div className="group flex flex-col gap-6 border border-line p-4 transition-shadow hover:shadow-card sm:flex-row">
      <Link
        href={href}
        className="relative aspect-square w-full shrink-0 overflow-hidden bg-surface sm:w-56"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:640px) 100vw, 224px"
          className="object-cover p-2 transition-transform duration-700 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute left-3 top-3">
            <ProductBadge badge={product.badge} />
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col">
        <p className="text-sm font-medium uppercase tracking-wide text-brand">
          {product.brand}
        </p>
        <Link
          href={href}
          className="mt-1 font-display text-xl font-bold text-ink transition-colors hover:text-brand"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-sm text-muted">({product.reviewCount})</span>
        </div>
        <p className="mt-3 line-clamp-2 text-body">{product.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
          <div className="flex items-center gap-2">
            {product.oldPrice && (
              <span className="text-muted line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            <span className="font-display text-2xl font-bold text-brand">
              {formatPrice(product.price)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => {
                add(product);
                toast.success(`${product.name} added to cart`);
              }}
            >
              Add To Cart
            </Button>
            <button
              aria-label="Add to wishlist"
              onClick={() => {
                toggleWishlist(product.id);
                toast.success("Wishlist updated");
              }}
              className="grid h-10 w-10 place-items-center border border-line text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <Heart className="h-5 w-5" />
            </button>
            <button
              aria-label="Quick view"
              onClick={() => onQuickView?.(product)}
              className="grid h-10 w-10 place-items-center border border-line text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <Eye className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
