"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { EmptyState } from "@/components/ui/EmptyState";
import { CouponInput } from "@/components/cart/CouponInput";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { useCart, lineKey } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/useHydrated";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const updateQty = useCart((s) => s.updateQty);
  const addWishlist = useWishlist((s) => s.toggle);
  const hydrated = useHydrated();

  return (
    <main>
      <PageBanner
        title="Shopping Cart"
        crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />

      <div className="container-pw py-14 lg:py-20">
        {!hydrated ? null : items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-9 w-9" />}
            title="Your cart is empty"
            message="Looks like you haven't added anything yet. Explore our range and find your next ride."
            actionLabel="Continue Shopping"
            actionHref="/shop"
          />
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
            {/* items */}
            <div>
              <div className="hidden border-b border-line pb-3 text-sm font-semibold uppercase tracking-wide text-muted sm:grid sm:grid-cols-[2fr_1fr_1fr_auto] sm:gap-4">
                <span>Product</span>
                <span>Quantity</span>
                <span className="text-right">Subtotal</span>
                <span className="w-8" />
              </div>
              <AnimatePresence initial={false}>
                {items.map((line) => {
                  const key = lineKey(line);
                  return (
                    <motion.div
                      key={key}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="grid grid-cols-1 items-center gap-4 border-b border-line py-6 sm:grid-cols-[2fr_1fr_1fr_auto]"
                    >
                      <div className="flex items-center gap-4">
                        <Link
                          href={`/product/${line.slug}`}
                          className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-surface"
                        >
                          <Image src={line.image} alt={line.name} fill sizes="96px" className="object-cover p-1" />
                        </Link>
                        <div>
                          <Link
                            href={`/product/${line.slug}`}
                            className="font-display font-semibold text-ink hover:text-brand"
                          >
                            {line.name}
                          </Link>
                          {(line.size || line.color) && (
                            <p className="mt-1 text-sm text-muted">
                              {[line.color, line.size].filter(Boolean).join(" · ")}
                            </p>
                          )}
                          <p className="mt-1 text-sm font-medium text-brand">
                            {formatPrice(line.price)}
                          </p>
                        </div>
                      </div>

                      <QuantitySelector
                        value={line.quantity}
                        onChange={(v) => updateQty(key, v)}
                      />

                      <span className="font-display text-lg font-bold text-ink sm:text-right">
                        {formatPrice(line.price * line.quantity)}
                      </span>

                      <div className="flex items-center gap-2 sm:flex-col">
                        <button
                          aria-label="Move to wishlist"
                          onClick={() => {
                            addWishlist(line.id);
                            remove(key);
                            toast.success("Moved to wishlist");
                          }}
                          className="grid h-9 w-9 place-items-center text-muted transition-colors hover:text-brand"
                        >
                          <Heart className="h-5 w-5" />
                        </button>
                        <button
                          aria-label="Remove item"
                          onClick={() => {
                            remove(key);
                            toast.success("Item removed");
                          }}
                          className="grid h-9 w-9 place-items-center text-muted transition-colors hover:text-brand"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <div className="mt-6">
                <Button href="/shop" variant="outline" size="sm">
                  ← Continue Shopping
                </Button>
              </div>
            </div>

            {/* summary */}
            <div className="space-y-4">
              <CouponInput />
              <OrderSummary>
                <Button href="/checkout" className="mt-6 w-full">
                  Proceed To Checkout <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="mt-3 text-center text-xs text-muted">
                  Secure checkout · Free shipping over $99
                </p>
              </OrderSummary>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
