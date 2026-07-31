"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, BarChart2, Check, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { cn, formatPrice, discountPercent } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useCompare } from "@/store/compare";
import type { Product } from "@/lib/types";

export function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const toggleWishlist = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleCompare = useCompare((s) => s.toggle);

  const [size, setSize] = useState(product.sizes?.[0]);
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const [qty, setQty] = useState(1);

  const inStock = product.stock > 0 && product.badge?.type !== "oos";
  const discount = product.oldPrice
    ? discountPercent(product.oldPrice, product.price)
    : 0;
  const emi = (product.price / 12).toFixed(2);

  const handleAdd = () => {
    add(product, { size, color, quantity: qty });
    toast.success(`${product.name} added to cart`);
  };
  const handleBuyNow = () => {
    add(product, { size, color, quantity: qty });
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col">
      <p className="text-sm font-medium uppercase tracking-wide text-brand">
        {product.brand}
      </p>
      <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight text-ink lg:text-4xl">
        {product.name}
      </h1>

      <div className="mt-3 flex items-center gap-3">
        <StarRating rating={product.rating} />
        <a href="#reviews" className="text-sm text-muted hover:text-brand">
          ({product.reviewCount} Reviews)
        </a>
      </div>

      <div className="mt-4 flex items-center gap-3">
        {product.oldPrice && (
          <span className="text-xl text-muted line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}
        <span className="font-display text-4xl font-bold text-brand">
          {formatPrice(product.price)}
        </span>
        {discount > 0 && (
          <span className="rounded bg-brand/10 px-2 py-1 text-sm font-semibold text-brand">
            Save {discount}%
          </span>
        )}
      </div>

      <ul className="mt-6 space-y-2.5">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-body">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-md bg-surface px-4 py-3 text-sm text-body">
        Or pay in <span className="font-semibold text-ink">12 EMIs</span> of{" "}
        <span className="font-semibold text-brand">{formatPrice(Number(emi))}</span>/mo.
      </div>

      {/* color */}
      {product.colors && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-ink">
            Colour: <span className="font-normal text-body">{color}</span>
          </p>
          <div className="flex gap-2.5">
            {product.colors.map((c) => (
              <button
                key={c.name}
                aria-label={c.name}
                title={c.name}
                onClick={() => setColor(c.name)}
                className={cn(
                  "h-9 w-9 rounded-full border-2 transition-transform",
                  color === c.name ? "scale-110 border-brand" : "border-line"
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* size */}
      {product.sizes && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-ink">Frame Size</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={cn(
                  "grid h-11 min-w-11 place-items-center border px-3 font-display font-semibold transition-colors",
                  size === s
                    ? "border-brand bg-brand text-white"
                    : "border-line text-ink hover:border-brand"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* stock */}
      <div className="mt-6">
        {inStock ? (
          <span className="inline-flex items-center gap-2 rounded bg-fresh/15 px-3 py-1.5 text-sm font-medium text-[#3d8b37]">
            <Check className="h-4 w-4" /> In Stock ({product.stock} available)
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 rounded bg-amber-badge/15 px-3 py-1.5 text-sm font-medium text-amber-badge">
            Out Of Stock
          </span>
        )}
      </div>

      {/* actions */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <QuantitySelector value={qty} onChange={setQty} />
        <Button onClick={handleAdd} disabled={!inStock} className="flex-1 min-w-[160px]">
          Add To Cart
        </Button>
      </div>
      <Button
        variant="dark"
        onClick={handleBuyNow}
        disabled={!inStock}
        className="mt-3 w-full"
      >
        Buy Now
      </Button>

      <div className="mt-5 flex items-center gap-6">
        <button
          onClick={() => {
            toggleWishlist(product.id);
            toast.success("Wishlist updated");
          }}
          className={cn(
            "flex items-center gap-2 text-sm font-medium transition-colors",
            wished ? "text-brand" : "text-body hover:text-brand"
          )}
        >
          <Heart className="h-5 w-5" fill={wished ? "currentColor" : "none"} />
          Add to Wishlist
        </button>
        <button
          onClick={() => {
            toggleCompare(product.id);
            toast.success("Compare list updated");
          }}
          className="flex items-center gap-2 text-sm font-medium text-body transition-colors hover:text-brand"
        >
          <BarChart2 className="h-5 w-5" /> Add to Compare
        </button>
      </div>

      {/* trust strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
        {[
          { icon: Truck, title: "Free Shipping", sub: "On orders over $99" },
          { icon: RotateCcw, title: "30-Day Returns", sub: "Hassle-free returns" },
          { icon: ShieldCheck, title: "2-Year Warranty", sub: "Quality guaranteed" },
        ].map((t) => (
          <div key={t.title} className="flex items-center gap-3">
            <t.icon className="h-8 w-8 shrink-0 text-brand" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold text-ink">{t.title}</p>
              <p className="text-xs text-muted">{t.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* meta */}
      <div className="mt-6 space-y-1.5 text-sm text-muted">
        <p>
          <span className="text-ink">SKU:</span> {product.sku}
        </p>
        <p>
          <span className="text-ink">Category:</span> {product.category}
        </p>
        <p>
          <span className="text-ink">Tags:</span> {product.tags.join(", ")}
        </p>
      </div>
    </div>
  );
}
