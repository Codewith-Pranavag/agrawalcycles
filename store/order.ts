import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "./cart";
import type { OrderTotals } from "@/lib/pricing";

export interface Order {
  id: string;
  date: string;
  items: CartLine[];
  totals: OrderTotals;
  address: {
    name: string;
    email: string;
    phone: string;
    line1: string;
    city: string;
    state: string;
    zip: string;
  };
  delivery: string;
  payment: string;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
}

interface OrderState {
  orders: Order[];
  last: Order | null;
  place: (order: Order) => void;
}

export const useOrders = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      last: null,
      place: (order) => set({ orders: [order, ...get().orders], last: order }),
    }),
    { name: "pathway-orders" }
  )
);
