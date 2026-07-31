import { cn } from "@/lib/utils";
import { CATALOG } from "@/lib/catalog";
import { PageTitle, Table, StatusPill } from "@/components/admin/widgets";

export default function AdminInventoryPage() {
  return (
    <div>
      <PageTitle title="Inventory" />
      <Table head={["SKU", "Product", "In Stock", "Level", "Status"]}>
        {CATALOG.slice(0, 14).map((p) => {
          const level = Math.min(100, (p.stock / 40) * 100);
          const low = p.stock > 0 && p.stock < 8;
          return (
            <tr key={p.id} className="hover:bg-surface">
              <td className="px-5 py-3.5 font-mono text-xs text-muted">{p.sku}</td>
              <td className="px-5 py-3.5 line-clamp-1 max-w-[240px] font-medium text-ink">{p.name}</td>
              <td className="px-5 py-3.5 text-body">{p.stock} units</td>
              <td className="px-5 py-3.5">
                <div className="h-2 w-32 overflow-hidden rounded-full bg-surface">
                  <div
                    className={cn("h-full rounded-full", low ? "bg-amber-badge" : "bg-fresh")}
                    style={{ width: `${level}%` }}
                  />
                </div>
              </td>
              <td className="px-5 py-3.5">
                <StatusPill status={p.stock === 0 ? "Out of Stock" : low ? "Pending" : "In Stock"} />
              </td>
            </tr>
          );
        })}
      </Table>
    </div>
  );
}
