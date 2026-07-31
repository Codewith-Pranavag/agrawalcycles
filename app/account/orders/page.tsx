"use client";

import Link from "next/link";
import Image from "next/image";
import { Package } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useOrders } from "@/store/order";
import { useHydrated } from "@/hooks/useHydrated";

export default function OrdersPage() {
  const orders = useOrders((s) => s.orders);
  const hydrated = useHydrated();

  if (!hydrated) return null;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Orders</h1>
      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={<Package className="h-9 w-9" />}
            title="No orders yet"
            message="When you place an order it will appear here."
            actionLabel="Start Shopping"
            actionHref="/shop"
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {orders.map((o) => (
            <div key={o.id} className="rounded-lg border border-line p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="font-display font-bold text-ink">Order #{o.id}</p>
                  <p className="text-sm text-muted">
                    Placed on {new Date(o.date).toLocaleDateString()}
                  </p>
                </div>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                  {o.status}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {o.items.slice(0, 4).map((l) => (
                  <div key={l.id + (l.size ?? "")} className="relative h-14 w-14 overflow-hidden rounded bg-surface">
                    <Image src={l.image} alt={l.name} fill sizes="56px" className="object-cover p-1" />
                  </div>
                ))}
                {o.items.length > 4 && (
                  <span className="text-sm text-muted">+{o.items.length - 4} more</span>
                )}
                <div className="ml-auto flex items-center gap-4">
                  <span className="font-display text-lg font-bold text-brand">
                    {formatPrice(o.totals.total)}
                  </span>
                  <Button href={`/invoice?id=${o.id}`} variant="outline" size="sm">
                    Invoice
                  </Button>
                  <Button href="/track-order" size="sm">
                    Track
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
