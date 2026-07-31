"use client";

import { useState } from "react";
import { toast } from "sonner";
import { findCoupon } from "@/lib/pricing";
import { useCoupon } from "@/store/coupon";

export function CouponInput() {
  const [code, setCode] = useState("");
  const coupon = useCoupon((s) => s.coupon);
  const apply = useCoupon((s) => s.apply);
  const clear = useCoupon((s) => s.clear);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findCoupon(code);
    if (found) {
      apply(found);
      toast.success(`Coupon "${found.code}" applied — ${found.description}`);
      setCode("");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-md border border-fresh/40 bg-fresh/10 px-4 py-3">
        <span className="text-sm">
          <span className="font-semibold text-ink">{coupon.code}</span> applied
        </span>
        <button
          onClick={() => {
            clear();
            toast.success("Coupon removed");
          }}
          className="text-sm font-medium text-brand hover:underline"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Promo code (try GET25OFF)"
        className="field flex-1"
      />
      <button
        type="submit"
        className="bg-ink px-5 font-display text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-black"
      >
        Apply
      </button>
    </form>
  );
}
