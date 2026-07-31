"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewForm } from "./ReviewForm";
import { getReviews } from "@/lib/reviews";
import type { Product } from "@/lib/types";

const TABS = ["Description", "Specifications", "Reviews", "Shipping"] as const;
type Tab = (typeof TABS)[number];

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<Tab>("Description");
  const reviews = getReviews(product.id, 4);

  return (
    <div id="reviews">
      <div className="flex flex-wrap gap-2 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative px-5 py-4 font-display text-sm font-bold uppercase tracking-wide transition-colors",
              tab === t ? "text-brand" : "text-ink hover:text-brand"
            )}
          >
            {t}
            {t === "Reviews" && ` (${product.reviewCount})`}
            {tab === t && (
              <motion.span
                layoutId="tab-underline"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-brand"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="py-8"
        >
          {tab === "Description" && (
            <div className="max-w-3xl space-y-4 text-body">
              <p>{product.description}</p>
              <p>
                Every Agrawal Cycles product is rigorously tested by our in-house
                technicians to ensure it meets the highest standards of
                performance and safety. Whether you are a weekend explorer or a
                dedicated athlete, this is built to elevate your ride.
              </p>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "Specifications" && (
            <div className="max-w-2xl overflow-hidden rounded-md border border-line">
              <table className="w-full text-left">
                <tbody className="divide-y divide-line">
                  {product.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 ? "bg-surface" : "bg-white"}>
                      <th className="w-1/3 px-5 py-3.5 font-display font-semibold text-ink">
                        {s.label}
                      </th>
                      <td className="px-5 py-3.5 text-body">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "Reviews" && (
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-6 rounded-md bg-surface p-6">
                  <div className="text-center">
                    <p className="font-display text-5xl font-bold text-ink">
                      {product.rating.toFixed(1)}
                    </p>
                    <StarRating rating={product.rating} className="mt-2" />
                    <p className="mt-1 text-sm text-muted">
                      {product.reviewCount} reviews
                    </p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((n) => (
                      <div key={n} className="flex items-center gap-2 text-sm">
                        <span className="flex items-center gap-1 text-muted">
                          {n} <Star className="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" strokeWidth={0} />
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                          <div
                            className="h-full bg-[#FBBF24]"
                            style={{ width: `${n === 5 ? 70 : n === 4 ? 20 : 5}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="mt-6 space-y-6">
                  {reviews.map((r) => (
                    <li key={r.id} className="border-b border-line pb-6 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 overflow-hidden rounded-full">
                          <Image src={r.avatar} alt={r.name} fill sizes="44px" className="object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold text-ink">
                            {r.name}
                            {r.verified && (
                              <span className="ml-2 text-xs font-medium text-fresh">
                                ✓ Verified
                              </span>
                            )}
                          </p>
                          <StarRating rating={r.rating} />
                        </div>
                        <span className="ml-auto text-sm text-muted">{r.date}</span>
                      </div>
                      <p className="mt-3 font-display font-semibold text-ink">{r.title}</p>
                      <p className="mt-1 text-body">{r.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <ReviewForm />
            </div>
          )}

          {tab === "Shipping" && (
            <div className="max-w-3xl space-y-4 text-body">
              <p>
                <span className="font-semibold text-ink">Free standard shipping</span>{" "}
                on all orders over $99. Orders are typically dispatched within 24
                hours and delivered in 2–3 business days.
              </p>
              <p>
                <span className="font-semibold text-ink">Returns:</span> Not quite
                right? Return any unused item within 30 days for a full refund. See
                our Return Policy for details.
              </p>
              <p>
                <span className="font-semibold text-ink">Warranty:</span> This
                product is covered by a 2-year manufacturer warranty against defects
                in materials and workmanship.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
