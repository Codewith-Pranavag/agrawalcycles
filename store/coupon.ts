import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Coupon } from "@/lib/pricing";

interface CouponState {
  coupon: Coupon | null;
  apply: (c: Coupon) => void;
  clear: () => void;
}

export const useCoupon = create<CouponState>()(
  persist(
    (set) => ({
      coupon: null,
      apply: (c) => set({ coupon: c }),
      clear: () => set({ coupon: null }),
    }),
    { name: "pathway-coupon" }
  )
);
