"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  ChevronDown,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Pill } from "@/components/ui/Pill";
import { TopBar } from "./TopBar";
import { MobileNav } from "./MobileNav";
import { SearchOverlay } from "./SearchOverlay";
import { NAV_ITEMS, type NavItem } from "./nav-data";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/useHydrated";

function IconButton({
  children,
  label,
  count,
  href,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  count?: number;
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      {children}
      {typeof count === "number" && (
        <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-none text-white">
          {count}
        </span>
      )}
    </>
  );
  const cls =
    "group relative grid h-10 w-10 place-items-center text-ink transition-colors hover:text-brand";
  if (href) {
    return (
      <Link href={href} aria-label={label} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button aria-label={label} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

function MegaPanel({ item }: { item: NavItem }) {
  if (!item.mega) return null;
  const { columns, promos } = item.mega;
  return (
    <div className="grid grid-cols-12 gap-8 p-8">
      <div className="col-span-7 grid grid-cols-3 gap-6">
        {columns.map((col) => (
          <div key={col.heading}>
            <h4 className="mb-4 font-display text-[17px] font-bold text-ink">
              {col.heading}
            </h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[15px] text-body transition-colors hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className={cn(
          "col-span-5 grid gap-5",
          promos && promos.length > 1 ? "grid-cols-2" : "grid-cols-1"
        )}
      >
        {promos?.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            className="group relative flex flex-col justify-start overflow-hidden rounded-md"
          >
            <Image
              src={p.image}
              alt={p.title}
              width={320}
              height={320}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
            <div className="relative p-5">
              <span className="inline-block rounded bg-white px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-ink">
                {p.badge}
              </span>
              <h5 className="mt-4 max-w-[80%] font-display text-xl font-bold leading-tight text-white">
                {p.title}
              </h5>
              <p className="mt-3 text-sm font-medium text-white/90">
                {p.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function DropdownPanel({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="min-w-[220px] py-3">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            href={l.href}
            className="block px-6 py-2 text-[15px] text-body transition-colors hover:text-brand"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  const [active, setActive] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.items.reduce((n, l) => n + l.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeItem = active !== null ? NAV_ITEMS[active] : null;
  const hasMega = !!activeItem?.mega;

  return (
    <header className="relative z-50">
      <TopBar />

      <div
        className={cn(
          "sticky top-0 z-50 bg-white transition-shadow duration-300",
          scrolled ? "shadow-nav" : "border-b border-line"
        )}
        onMouseLeave={() => setActive(null)}
      >
        <div className="container-pw relative">
          <nav className="flex h-[76px] items-center justify-between">
            <Logo />

            {/* desktop menu */}
            <ul className="hidden items-center gap-7 xl:flex">
              {NAV_ITEMS.map((item, i) => {
                const isActive = active === i;
                const isHome = item.label === "Home";
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActive(i)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1 py-6 font-display text-[15px] font-bold uppercase tracking-wide transition-colors",
                        isHome || isActive
                          ? "text-brand"
                          : "text-ink hover:text-brand"
                      )}
                    >
                      <span className="relative">
                        {item.label}
                        {item.pill && (
                          <Pill text={item.pill.text} tone={item.pill.tone} />
                        )}
                      </span>
                      {(item.mega || item.dropdown) && (
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-300",
                            isActive && "rotate-180"
                          )}
                        />
                      )}
                    </Link>

                    {/* simple dropdown positioned under the item */}
                    <AnimatePresence>
                      {isActive && item.dropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 12 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="absolute left-0 top-full z-50 overflow-hidden rounded-b-md border-t-2 border-brand bg-white shadow-card"
                        >
                          <DropdownPanel links={item.dropdown} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            {/* right icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <IconButton label="Search" onClick={() => setSearchOpen(true)}>
                <Search className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </IconButton>
              <IconButton label="Account" href="/account">
                <User className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </IconButton>
              <IconButton
                label="Wishlist"
                href="/wishlist"
                count={hydrated ? wishCount : 0}
              >
                <Heart className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </IconButton>
              <IconButton
                label="Cart"
                href="/cart"
                count={hydrated ? cartCount : 0}
              >
                <ShoppingCart className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </IconButton>
              <button
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className="ml-1 grid h-10 w-10 place-items-center text-ink xl:hidden"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </nav>

          {/* full-width mega panel */}
          <AnimatePresence>
            {activeItem && hasMega && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onMouseEnter={() => setActive(active)}
                className="absolute left-0 right-0 top-full z-40 border-t-2 border-brand bg-white shadow-card"
              >
                <MegaPanel item={activeItem} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
