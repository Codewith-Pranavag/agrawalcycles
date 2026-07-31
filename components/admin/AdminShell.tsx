"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Boxes,
  Ticket,
  BarChart3,
  Star,
  Settings,
  Menu,
  X,
  Bell,
  Search,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ROLE_LABELS, type Permission } from "@/lib/rbac";
import { useAdminAuth } from "./AdminAuthProvider";
import { useAdminTheme } from "@/store/adminTheme";
import { useHydrated } from "@/hooks/useHydrated";

const NAV: { href: string; label: string; icon: typeof LayoutDashboard; perm: Permission }[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, perm: "dashboard:view" },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart, perm: "orders:view" },
  { href: "/admin/products", label: "Products", icon: Package, perm: "products:view" },
  { href: "/admin/customers", label: "Customers", icon: Users, perm: "customers:view" },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes, perm: "inventory:view" },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket, perm: "coupons:view" },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3, perm: "analytics:view" },
  { href: "/admin/reviews", label: "Reviews", icon: Star, perm: "reviews:view" },
  { href: "/admin/settings", label: "Settings", icon: Settings, perm: "settings:manage" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, can, logout } = useAdminAuth();
  const { theme, toggle } = useAdminTheme();
  const hydrated = useHydrated();
  const dark = hydrated && theme === "dark";

  // Login screen renders bare (no chrome), but still theme-aware.
  if (pathname === "/admin/login") {
    return <div className={dark ? "dark" : undefined}>{children}</div>;
  }

  const nav = NAV.filter((item) => can(item.perm));

  const sidebar = (
    <nav className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Logo />
      </div>
      <ul className="flex-1 space-y-1 overflow-y-auto p-4">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-brand text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <item.icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-white/10 p-4">
        <Link href="/" className="text-sm text-white/60 hover:text-white">
          ← Back to store
        </Link>
      </div>
    </nav>
  );

  return (
    <div className={dark ? "dark" : undefined}>
      <div className="min-h-screen bg-surface dark:bg-[#0f1418]">
        <aside className="fixed inset-y-0 left-0 hidden w-64 bg-ink dark:bg-[#161c22] lg:block">
          {sidebar}
        </aside>

        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-64 bg-ink dark:bg-[#161c22]">
              <button
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-4 text-white/70"
              >
                <X className="h-6 w-6" />
              </button>
              {sidebar}
            </aside>
          </div>
        )}

        <div className="lg:pl-64">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-line bg-white px-4 dark:border-white/10 dark:bg-[#161c22] sm:px-6">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-6 w-6 text-ink dark:text-white" />
            </button>
            <div className="relative hidden max-w-sm flex-1 sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                placeholder="Search…"
                className="h-10 w-full rounded-md border border-line bg-surface pl-10 pr-4 text-sm text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#0f1418] dark:text-white"
              />
            </div>
            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="grid h-9 w-9 place-items-center rounded-md text-ink transition-colors hover:bg-surface dark:text-white dark:hover:bg-white/10"
              >
                {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button className="relative text-ink dark:text-white" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-brand" />
              </button>
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white">
                  {user?.name.split(" ").map((n) => n[0]).join("").slice(0, 2) ?? "AD"}
                </span>
                <div className="hidden leading-tight sm:block">
                  <p className="text-sm font-medium text-ink dark:text-white">{user?.name ?? "Admin"}</p>
                  <p className="text-xs text-muted">{user ? ROLE_LABELS[user.role] : ""}</p>
                </div>
              </div>
              <button
                onClick={logout}
                aria-label="Sign out"
                className="grid h-9 w-9 place-items-center rounded-md text-ink transition-colors hover:bg-surface hover:text-brand dark:text-white dark:hover:bg-white/10"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </header>

          <main className="p-4 text-ink dark:text-white/90 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
