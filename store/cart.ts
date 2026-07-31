import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/types";

export interface CartLine {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity: number;
}

interface CartState {
  items: CartLine[];
  add: (
    product: Product,
    opts?: { size?: string; color?: string; quantity?: number }
  ) => void;
  remove: (key: string) => void;
  updateQty: (key: string, quantity: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
}

/** Unique key for a cart line (product + chosen variants). */
export const lineKey = (l: Pick<CartLine, "id" | "size" | "color">) =>
  `${l.id}-${l.size ?? ""}-${l.color ?? ""}`;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product, opts = {}) => {
        const { size, color, quantity = 1 } = opts;
        const key = lineKey({ id: product.id, size, color });
        const items = [...get().items];
        const existing = items.find((l) => lineKey(l) === key);
        if (existing) {
          existing.quantity += quantity;
        } else {
          items.push({
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            color,
            quantity,
          });
        }
        set({ items });
      },
      remove: (key) =>
        set({ items: get().items.filter((l) => lineKey(l) !== key) }),
      updateQty: (key, quantity) =>
        set({
          items: get().items.map((l) =>
            lineKey(l) === key ? { ...l, quantity: Math.max(1, quantity) } : l
          ),
        }),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((n, l) => n + l.quantity, 0),
      subtotal: () =>
        get().items.reduce((n, l) => n + l.price * l.quantity, 0),
    }),
    { name: "pathway-cart" }
  )
);
