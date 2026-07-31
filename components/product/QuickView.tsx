"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/store/cart";
import type { Product } from "@/lib/types";

export function QuickView({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);

  useEffect(() => {
    setQty(1);
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 gap-6 overflow-hidden rounded-lg bg-white p-6 sm:grid-cols-2 sm:p-8"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface text-ink transition-colors hover:bg-brand hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-square overflow-hidden rounded-md bg-surface">
              <Image src={product.image} alt={product.name} fill sizes="400px" className="object-cover p-3" />
            </div>

            <div className="flex flex-col">
              <p className="text-sm font-medium uppercase tracking-wide text-brand">
                {product.brand}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                {product.name}
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={product.rating} />
                <span className="text-sm text-muted">({product.reviewCount} reviews)</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                {product.oldPrice && (
                  <span className="text-lg text-muted line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
                <span className="font-display text-3xl font-bold text-brand">
                  {formatPrice(product.price)}
                </span>
              </div>
              <p className="mt-4 line-clamp-3 text-body">{product.description}</p>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                <QuantitySelector value={qty} onChange={setQty} />
                <Button
                  onClick={() => {
                    add(product, { quantity: qty });
                    toast.success(`${product.name} added to cart`);
                    onClose();
                  }}
                >
                  Add To Cart
                </Button>
              </div>
              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="mt-4 text-sm font-medium text-brand hover:underline"
              >
                View full details →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
