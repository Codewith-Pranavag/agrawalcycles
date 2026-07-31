export const FREE_SHIPPING_THRESHOLD = 99;
export const FLAT_SHIPPING = 15;
export const TAX_RATE = 0.08;

export interface Coupon {
  code: string;
  type: "percent" | "flat";
  value: number;
  description: string;
}

export const COUPONS: Coupon[] = [
  { code: "GET25OFF", type: "percent", value: 25, description: "25% off your order" },
  { code: "SAVE50", type: "flat", value: 50, description: "$50 off orders over $300" },
  { code: "FREESHIP", type: "flat", value: 15, description: "Free shipping" },
];

export function findCoupon(code: string) {
  return COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
}

export function shippingFor(subtotal: number) {
  return subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : FLAT_SHIPPING;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

export function computeTotals(subtotal: number, coupon?: Coupon | null): OrderTotals {
  let discount = 0;
  if (coupon) {
    discount =
      coupon.type === "percent"
        ? (subtotal * coupon.value) / 100
        : Math.min(coupon.value, subtotal);
  }
  const discounted = Math.max(0, subtotal - discount);
  const shipping = shippingFor(discounted);
  const tax = +(discounted * TAX_RATE).toFixed(2);
  const total = +(discounted + shipping + tax).toFixed(2);
  return { subtotal, discount, shipping, tax, total };
}
