import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AdminThemeState {
  theme: "light" | "dark";
  toggle: () => void;
}

export const useAdminTheme = create<AdminThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",
      toggle: () => set({ theme: get().theme === "light" ? "dark" : "light" }),
    }),
    { name: "pathway-admin-theme" }
  )
);
