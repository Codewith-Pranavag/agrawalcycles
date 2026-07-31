"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Package, FileText } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useOrders } from "@/store/order";
import { useHydrated } from "@/hooks/useHydrated";

export function OrderSuccessView() {
  const params = useSearchParams();
  const id = params.get("id");
  const last = useOrders((s) => s.last);
  const hydrated = useHydrated();
  const order = last && (!id || last.id === id) ? last : null;

  return (
    <div className="container-pw py-20 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-fresh/15 text-fresh"
      >
        <CheckCircle2 className="h-14 w-14" strokeWidth={1.5} />
      </motion.div>
      <h1 className="mt-8 font-display text-4xl font-extrabold text-ink">
        Thank You For Your Order!
      </h1>
      <p className="mt-3 text-lg text-body">
        Your order has been placed successfully. A confirmation has been sent to your email.
      </p>
      {(id || order) && (
        <p className="mt-2 font-display text-lg font-bold text-brand">
          Order #{id ?? order?.id}
        </p>
      )}

      {hydrated && order && (
        <div className="mx-auto mt-10 max-w-md rounded-lg border border-line p-6 text-left">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="text-body">Order Total</span>
            <span className="font-display text-xl font-bold text-brand">
              {formatPrice(order.totals.total)}
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {order.items.map((l) => (
              <li key={l.id + (l.size ?? "")} className="flex justify-between text-sm">
                <span className="text-body">
                  {l.name} × {l.quantity}
                </span>
                <span className="font-medium text-ink">
                  {formatPrice(l.price * l.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href="/track-order">
          <Package className="h-4 w-4" /> Track Order
        </Button>
        <Button href="/account/orders" variant="outline">
          <FileText className="h-4 w-4" /> View Orders
        </Button>
        <Button href="/shop" variant="ghost">
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}
