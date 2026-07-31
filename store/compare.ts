import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX = 4;

interface CompareState {
  ids: number[];
  toggle: (id: number) => void;
  has: (id: number) => boolean;
  remove: (id: number) => void;
  clear: () => void;
  count: () => number;
}

export const useCompare = create<CompareState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const ids = get().ids;
        if (ids.includes(id)) {
          set({ ids: ids.filter((x) => x !== id) });
        } else if (ids.length < MAX) {
          set({ ids: [...ids, id] });
        }
      },
      has: (id) => get().ids.includes(id),
      remove: (id) => set({ ids: get().ids.filter((x) => x !== id) }),
      clear: () => set({ ids: [] }),
      count: () => get().ids.length,
    }),
    { name: "pathway-compare" }
  )
);
