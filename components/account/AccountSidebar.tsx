"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  MapPin,
  User,
  Heart,
  Bell,
  Ticket,
  Wallet,
  Star,
  LifeBuoy,
  Download,
  CreditCard,
  Gift,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const ACCOUNT_NAV = [
  { href: "/account", label: "Dashboard", icon: LayoutDashboard },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/profile", label: "My Profile", icon: User },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/notifications", label: "Notifications", icon: Bell },
  { href: "/account/coupons", label: "Coupons", icon: Ticket },
  { href: "/account/wallet", label: "Wallet", icon: Wallet },
  { href: "/account/loyalty-points", label: "Loyalty Points", icon: Gift },
  { href: "/account/reviews", label: "My Reviews", icon: Star },
  { href: "/account/saved-cards", label: "Saved Cards", icon: CreditCard },
  { href: "/account/downloads", label: "Downloads", icon: Download },
  { href: "/account/support", label: "Support Tickets", icon: LifeBuoy },
];

export function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="rounded-lg border border-line p-3">
      <ul className="space-y-1">
        {ACCOUNT_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand text-white"
                    : "text-body hover:bg-surface hover:text-ink"
                )}
              >
                <item.icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            </li>
          );
        })}
        <li>
          <button
            onClick={() => {
              toast.success("Signed out");
              router.push("/login");
            }}
            className="flex w-full items-center gap-3 rounded-md px-4 py-2.5 text-sm font-medium text-body transition-colors hover:bg-surface hover:text-brand"
          >
            <LogOut className="h-[18px] w-[18px]" /> Sign Out
          </button>
        </li>
      </ul>
    </nav>
  );
}
