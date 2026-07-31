import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX = 8;

interface RecentlyViewedState {
  ids: number[];
  add: (id: number) => void;
}

export const useRecentlyViewed = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) =>
        set({ ids: [id, ...get().ids.filter((x) => x !== id)].slice(0, MAX) }),
    }),
    { name: "pathway-recently-viewed" }
  )
);
