"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Pill } from "@/components/ui/Pill";
import { NAV_ITEMS } from "./nav-data";

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 xl:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-y-0 left-0 z-[70] flex w-[86%] max-w-[360px] flex-col bg-white xl:hidden"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button
                aria-label="Close menu"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center text-ink"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-2">
              <ul>
                {NAV_ITEMS.map((item, i) => {
                  const children =
                    item.dropdown ??
                    item.mega?.columns.flatMap((c) => c.links) ??
                    null;
                  const expanded = openIdx === i;
                  return (
                    <li key={item.label} className="border-b border-line">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex-1 py-3.5 pl-5 font-display text-[15px] font-bold uppercase tracking-wide text-ink"
                        >
                          {item.label}
                          {item.pill && (
                            <Pill text={item.pill.text} tone={item.pill.tone} />
                          )}
                        </Link>
                        {children && (
                          <button
                            aria-label="Toggle submenu"
                            onClick={() => setOpenIdx(expanded ? null : i)}
                            className="grid h-11 w-12 place-items-center text-body"
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                expanded && "rotate-180"
                              )}
                            />
                          </button>
                        )}
                      </div>
                      <AnimatePresence>
                        {expanded && children && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden bg-surface"
                          >
                            {children.map((l) => (
                              <li key={l.label}>
                                <Link
                                  href={l.href}
                                  onClick={onClose}
                                  className="block py-2.5 pl-8 pr-5 text-[14px] text-body"
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
