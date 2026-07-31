"use client";

import { useSearchParams } from "next/navigation";
import { Printer } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FileText } from "lucide-react";
import { useOrders } from "@/store/order";
import { useHydrated } from "@/hooks/useHydrated";

export function InvoiceView() {
  const params = useSearchParams();
  const id = params.get("id");
  const orders = useOrders((s) => s.orders);
  const hydrated = useHydrated();
  const order = orders.find((o) => o.id === id) ?? orders[0];

  if (!hydrated) return null;

  if (!order) {
    return (
      <div className="container-pw py-14">
        <EmptyState
          icon={<FileText className="h-9 w-9" />}
          title="Invoice not found"
          message="We couldn't find an invoice for this order."
          actionLabel="Go to Orders"
          actionHref="/account/orders"
        />
      </div>
    );
  }

  return (
    <div className="container-pw py-14 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <h1 className="font-display text-2xl font-bold text-ink">Invoice</h1>
          <Button size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4" /> Print
          </Button>
        </div>

        <div className="rounded-lg border border-line p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
            <div>
              <span className="inline-flex items-center">
                <span className="rounded-md bg-brand px-2 py-0.5 font-display text-xl font-extrabold text-white">
                  Agrawal
                </span>
                <span className="ml-1 font-display text-xl font-extrabold text-ink">Cycles</span>
              </span>
              <p className="mt-2 text-sm text-muted">Mathura, Uttar Pradesh</p>
            </div>
            <div className="text-right">
              <p className="font-display text-lg font-bold text-ink">#{order.id}</p>
              <p className="text-sm text-muted">
                {new Date(order.date).toLocaleDateString()}
              </p>
              <span className="mt-1 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                {order.status}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">Billed To</p>
              <p className="mt-1 font-medium text-ink">{order.address.name}</p>
              <p className="text-sm text-body">{order.address.line1}</p>
              <p className="text-sm text-body">
                {order.address.city} {order.address.state} {order.address.zip}
              </p>
              <p className="text-sm text-body">{order.address.email}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">Payment</p>
              <p className="mt-1 text-body capitalize">{order.payment}</p>
              <p className="text-sm text-muted">Delivery: {order.delivery}</p>
            </div>
          </div>

          <table className="mt-8 w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="py-2 font-medium">Item</th>
                <th className="py-2 text-center font-medium">Qty</th>
                <th className="py-2 text-right font-medium">Price</th>
                <th className="py-2 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {order.items.map((l) => (
                <tr key={l.id + (l.size ?? "")}>
                  <td className="py-3 text-ink">{l.name}</td>
                  <td className="py-3 text-center text-body">{l.quantity}</td>
                  <td className="py-3 text-right text-body">{formatPrice(l.price)}</td>
                  <td className="py-3 text-right font-medium text-ink">
                    {formatPrice(l.price * l.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 ml-auto max-w-xs space-y-2 text-sm">
            <Row label="Subtotal" value={formatPrice(order.totals.subtotal)} />
            {order.totals.discount > 0 && (
              <Row label="Discount" value={`- ${formatPrice(order.totals.discount)}`} />
            )}
            <Row label="Shipping" value={order.totals.shipping === 0 ? "Free" : formatPrice(order.totals.shipping)} />
            <Row label="Tax" value={formatPrice(order.totals.tax)} />
            <div className="flex justify-between border-t border-line pt-2 font-display text-lg font-bold text-ink">
              <span>Total</span>
              <span className="text-brand">{formatPrice(order.totals.total)}</span>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-muted">
            Thank you for shopping with Agrawal Cycles!
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-body">
      <span>{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
