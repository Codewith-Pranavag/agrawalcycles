"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { PageTitle, Table, StatusPill } from "@/components/admin/widgets";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import type { AdminOrder } from "@/lib/server/store";

const STATUSES: AdminOrder["status"][] = ["Processing", "Shipped", "Delivered", "Cancelled", "Refunded"];

export default function AdminOrdersPage() {
  const { can } = useAdminAuth();
  const qc = useQueryClient();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const res = await fetch("/api/admin/orders");
      if (!res.ok) throw new Error("Failed to load orders");
      return (await res.json()).orders as AdminOrder[];
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: AdminOrder["status"] }) => {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-orders"] });
      qc.invalidateQueries({ queryKey: ["admin-stats"] });
      toast.success("Order status updated");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <PageTitle title="Orders" />
      {isLoading ? (
        <div className="grid place-items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
        </div>
      ) : (
        <Table head={["Order", "Customer", "Date", "Items", "Total", "Payment", "Status"]}>
          {(orders ?? []).map((o) => (
            <tr key={o.id} className="hover:bg-surface dark:hover:bg-white/5">
              <td className="px-5 py-3.5 font-medium text-ink dark:text-white">#{o.id}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{o.customer}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{o.date}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{o.items}</td>
              <td className="px-5 py-3.5 font-medium text-ink dark:text-white">{formatPrice(o.total)}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{o.payment}</td>
              <td className="px-5 py-3.5">
                {can("orders:edit") ? (
                  <select
                    value={o.status}
                    onChange={(e) => update.mutate({ id: o.id, status: e.target.value as AdminOrder["status"] })}
                    className="rounded-md border border-line bg-white px-2 py-1 text-xs text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#0f1418] dark:text-white"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                ) : (
                  <StatusPill status={o.status} />
                )}
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}
