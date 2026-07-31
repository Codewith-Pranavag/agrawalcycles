"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

const POPULAR = [
  "Mountain Bike",
  "Helmet",
  "E-Bike",
  "Road Bike",
  "Bike Light",
  "Pedals",
];

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!open) setQuery("");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATALOG.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const submit = (value: string) => {
    onClose();
    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-24 w-[92%] max-w-2xl rounded-lg bg-white p-6 shadow-card"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim()) submit(query);
              }}
              className="flex items-center gap-3 border-b border-line pb-4"
            >
              <Search className="h-6 w-6 text-brand" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for bikes, parts, accessories…"
                className="flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="text-muted transition-colors hover:text-brand"
              >
                <X className="h-6 w-6" />
              </button>
            </form>

            {results.length > 0 ? (
              <ul className="mt-4 max-h-[50vh] space-y-1 overflow-y-auto">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-4 rounded-md p-2 transition-colors hover:bg-surface"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-surface">
                        <Image src={p.image} alt={p.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-ink">{p.name}</p>
                        <p className="text-sm text-brand">{formatPrice(p.price)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6">
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
                  <TrendingUp className="h-4 w-4" /> Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((term) => (
                    <button
                      key={term}
                      onClick={() => submit(term)}
                      className="rounded-full border border-line px-4 py-2 text-sm text-body transition-colors hover:border-brand hover:text-brand"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
