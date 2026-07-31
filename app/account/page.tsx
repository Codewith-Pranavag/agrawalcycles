"use client";

import Link from "next/link";
import { Package, Heart, Wallet, Gift, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useOrders } from "@/store/order";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/useHydrated";

export default function AccountDashboard() {
  const orders = useOrders((s) => s.orders);
  const wishCount = useWishlist((s) => s.ids.length);
  const hydrated = useHydrated();

  const stats = [
    { icon: Package, label: "Total Orders", value: hydrated ? orders.length : 0, href: "/account/orders" },
    { icon: Heart, label: "Wishlist Items", value: hydrated ? wishCount : 0, href: "/wishlist" },
    { icon: Wallet, label: "Wallet Balance", value: "$120.00", href: "/account/wallet" },
    { icon: Gift, label: "Loyalty Points", value: "1,250", href: "/account/loyalty-points" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">
        Welcome back, Rahul 👋
      </h1>
      <p className="mt-1 text-body">
        Here&apos;s a snapshot of your account activity.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group rounded-lg border border-line p-5 transition-shadow hover:shadow-card"
          >
            <div className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
              <s.icon className="h-5 w-5" />
            </div>
            <p className="mt-4 font-display text-2xl font-bold text-ink">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-ink">Recent Orders</h2>
          <Link href="/account/orders" className="flex items-center gap-1 text-sm font-medium text-brand">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {hydrated && orders.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-surface text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-3 font-medium text-ink">#{o.id}</td>
                    <td className="px-5 py-3 text-body">
                      {new Date(o.date).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                        {o.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-ink">
                      {formatPrice(o.totals.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-line p-10 text-center text-body">
            You haven&apos;t placed any orders yet.{" "}
            <Link href="/shop" className="font-medium text-brand hover:underline">
              Start shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
