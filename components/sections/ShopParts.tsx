"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { PARTS } from "@/lib/products";

export function ShopParts() {
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });
  const [canScroll, setCanScroll] = useState(false);

  const update = useCallback(() => {
    if (embla) setCanScroll(embla.scrollSnapList().length > 1);
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    update();
    embla.on("reInit", update);
    return () => {
      embla.off("reInit", update);
    };
  }, [embla, update]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-pw">
        <SectionHeading
          eyebrow="Bicycle Accessories"
          title="Shop Bicycle Parts"
        />

        <div className="relative mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {PARTS.map((p) => (
                <div
                  key={p.id}
                  className="min-w-0 flex-[0_0_100%] pr-6 sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>

          {canScroll && (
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
        "absolute top-[30%] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-icon transition-colors duration-300 hover:bg-white hover:text-brand",
        className
      )}
    >
      <Icon className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
}
