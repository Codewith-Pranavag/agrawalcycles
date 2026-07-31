"use client";

import { useQuery } from "@tanstack/react-query";
import { DollarSign, ShoppingCart, Users, Package, Clock, XCircle, AlertTriangle, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { StatCard, BarChart, Card, Table, StatusPill } from "@/components/admin/widgets";
import type { AdminOrder } from "@/lib/server/store";

interface Stats {
  revenue: number;
  orders: number;
  customers: number;
  products: number;
  pending: number;
  cancelled: number;
  lowStock: number;
  outOfStock: number;
  recentOrders: AdminOrder[];
}

const REVENUE = [
  { label: "Jan", value: 42 }, { label: "Feb", value: 55 }, { label: "Mar", value: 48 },
  { label: "Apr", value: 68 }, { label: "May", value: 72 }, { label: "Jun", value: 61 },
  { label: "Jul", value: 88 }, { label: "Aug", value: 95 },
];

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) throw new Error("Failed to load stats");
      return res.json() as Promise<Stats>;
    },
  });

  if (isLoading || !data) {
    return (
      <div className="grid place-items-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl font-bold text-ink dark:text-white">Dashboard</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={DollarSign} label="Total Revenue" value={formatPrice(data.revenue)} delta={12.5} />
        <StatCard icon={ShoppingCart} label="Orders" value={String(data.orders)} delta={8.2} />
        <StatCard icon={Users} label="Customers" value={String(data.customers)} delta={5.1} />
        <StatCard icon={Package} label="Products" value={String(data.products)} delta={-2.4} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Clock} label="Pending Orders" value={String(data.pending)} />
        <StatCard icon={XCircle} label="Cancelled" value={String(data.cancelled)} />
        <StatCard icon={AlertTriangle} label="Low Stock" value={String(data.lowStock)} />
        <StatCard icon={Package} label="Out of Stock" value={String(data.outOfStock)} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Revenue Overview">
            <BarChart data={REVENUE} />
          </Card>
        </div>
        <Card title="Top Categories">
          <ul className="space-y-4">
            {[
              { name: "Mountain Bikes", pct: 38 }, { name: "Road Bikes", pct: 27 },
              { name: "E-Bikes", pct: 19 }, { name: "Accessories", pct: 11 }, { name: "Apparel", pct: 5 },
            ].map((c) => (
              <li key={c.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink dark:text-white/90">{c.name}</span>
                  <span className="text-muted">{c.pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface dark:bg-white/10">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${c.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Recent Orders">
          <Table head={["Order", "Customer", "Total", "Status"]}>
            {data.recentOrders.map((o) => (
              <tr key={o.id} className="hover:bg-surface dark:hover:bg-white/5">
                <td className="px-5 py-3 font-medium text-ink dark:text-white">#{o.id}</td>
                <td className="px-5 py-3 text-body dark:text-white/70">{o.customer}</td>
                <td className="px-5 py-3 text-ink dark:text-white">{formatPrice(o.total)}</td>
                <td className="px-5 py-3"><StatusPill status={o.status} /></td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </div>
  );
}
