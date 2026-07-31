"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PageTitle, Table, StatusPill } from "@/components/admin/widgets";
import type { AdminCustomer } from "@/lib/server/store";

export default function AdminCustomersPage() {
  const { data: customers, isLoading } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () => {
      const res = await fetch("/api/admin/customers");
      if (!res.ok) throw new Error("Failed to load customers");
      return (await res.json()).customers as AdminCustomer[];
    },
  });

  return (
    <div>
      <PageTitle title="Customers" />
      {isLoading ? (
        <div className="grid place-items-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
        </div>
      ) : (
        <Table head={["Customer", "Email", "Orders", "Total Spent", "Joined", "Status"]}>
          {(customers ?? []).map((c) => (
            <tr key={c.id} className="hover:bg-surface dark:hover:bg-white/5">
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/10 font-display text-sm font-bold text-brand">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span className="font-medium text-ink dark:text-white">{c.name}</span>
                </div>
              </td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{c.email}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{c.orders}</td>
              <td className="px-5 py-3.5 font-medium text-ink dark:text-white">{formatPrice(c.spent)}</td>
              <td className="px-5 py-3.5 text-body dark:text-white/70">{c.joined}</td>
              <td className="px-5 py-3.5"><StatusPill status={c.status} /></td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}
