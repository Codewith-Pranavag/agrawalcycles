"use client";

import { formatPrice } from "@/lib/utils";
import { computeTotals } from "@/lib/pricing";
import { useCart } from "@/store/cart";
import { useCoupon } from "@/store/coupon";

export function OrderSummary({
  children,
}: {
  children?: React.ReactNode;
}) {
  const subtotal = useCart((s) =>
    s.items.reduce((n, l) => n + l.price * l.quantity, 0)
  );
  const coupon = useCoupon((s) => s.coupon);
  const t = computeTotals(subtotal, coupon);

  return (
    <div className="rounded-lg border border-line bg-white p-6">
      <h3 className="font-display text-xl font-bold text-ink">Order Summary</h3>
      <dl className="mt-5 space-y-3 text-body">
        <Row label="Subtotal" value={formatPrice(t.subtotal)} />
        {t.discount > 0 && (
          <Row label="Discount" value={`- ${formatPrice(t.discount)}`} accent />
        )}
        <Row
          label="Shipping"
          value={t.shipping === 0 ? "Free" : formatPrice(t.shipping)}
        />
        <Row label="Tax (8%)" value={formatPrice(t.tax)} />
        <div className="border-t border-line pt-3">
          <div className="flex items-center justify-between">
            <dt className="font-display text-lg font-bold text-ink">Total</dt>
            <dd className="font-display text-2xl font-bold text-brand">
              {formatPrice(t.total)}
            </dd>
          </div>
        </div>
      </dl>
      {children}
    </div>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt>{label}</dt>
      <dd className={accent ? "font-medium text-fresh" : "font-medium text-ink"}>
        {value}
      </dd>
    </div>
  );
}
