"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS, type Product } from "@/lib/products";

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export function ProductsCarousel() {
  const pages = chunk<Product>(PRODUCTS, 8);
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-pw">
        <SectionHeading eyebrow="Our Products" title="Featured Products" />

        <div className="relative mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {pages.map((page, pi) => (
                <div key={pi} className="min-w-0 flex-[0_0_100%]">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4"
                  >
                    {page.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {pages.length > 1 && (
            <>
              <Arrow
                dir="prev"
                onClick={() => embla?.scrollPrev()}
                className="-left-3 lg:-left-6"
              />
              <Arrow
                dir="next"
                onClick={() => embla?.scrollNext()}
                className="-right-3 lg:-right-6"
              />
              <div className="mt-8 flex justify-center gap-2">
                {pages.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to page ${i + 1}`}
                    onClick={() => embla?.scrollTo(i)}
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      selected === i ? "w-6 bg-brand" : "w-2.5 bg-line"
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Arrow({
  dir,
  onClick,
  className,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  className?: string;
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      aria-label={dir === "prev" ? "Previous" : "Next"}
      onClick={onClick}
      className={cn(
        "absolute top-[26%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-icon transition-colors duration-300 hover:bg-white hover:text-brand",
        className
      )}
    >
      <Icon className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
}
