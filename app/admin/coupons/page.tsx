import { Plus } from "lucide-react";
import { COUPONS } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import { PageTitle, Table, StatusPill } from "@/components/admin/widgets";

export default function AdminCouponsPage() {
  return (
    <div>
      <PageTitle
        title="Coupons"
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New Coupon
          </Button>
        }
      />
      <Table head={["Code", "Type", "Value", "Description", "Status"]}>
        {COUPONS.map((c) => (
          <tr key={c.code} className="hover:bg-surface">
            <td className="px-5 py-3.5 font-display font-bold text-ink">{c.code}</td>
            <td className="px-5 py-3.5 capitalize text-body">{c.type}</td>
            <td className="px-5 py-3.5 text-ink">
              {c.type === "percent" ? `${c.value}%` : `$${c.value}`}
            </td>
            <td className="px-5 py-3.5 text-body">{c.description}</td>
            <td className="px-5 py-3.5"><StatusPill status="Active" /></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
