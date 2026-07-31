"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Slide = {
  eyebrow: string;
  title: string[];
  image: string;
};

const SLIDES: Slide[] = [
  {
    eyebrow: "Cube Stereo Hybrid 120",
    title: ["Here You Find Right", "City E-Bike"],
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1920&q=80",
  },
  {
    eyebrow: "Mondraker Chaser RX",
    title: ["Providing Services For", "A Safer Ride"],
    image:
      "https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=1920&q=80",
  },
];

const contentVariants = {
  hide: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const itemVariants = {
  hide: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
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
    <section className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {SLIDES.map((slide, i) => {
            const isActive = selected === i;
            return (
              <div
                key={i}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                <div className="relative h-[calc(100vh-120px)] max-h-[760px] min-h-[520px] w-full overflow-hidden">
                  {/* background with slow ken-burns zoom while active */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{ scale: isActive ? 1.12 : 1.02 }}
                    transition={{ duration: 6, ease: "linear" }}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title.join(" ")}
                      fill
                      priority={i === 0}
                      sizes="100vw"
                      className="object-cover"
                    />
                  </motion.div>
                  {/* subtle contrast overlay */}
                  <div className="absolute inset-0 bg-black/25" />

                  {/* centered content */}
                  <motion.div
                    variants={contentVariants}
                    initial="hide"
                    animate={isActive ? "show" : "hide"}
                    className="container-pw relative flex h-full flex-col items-center justify-center text-center"
                  >
                    <motion.p
                      variants={itemVariants}
                      className="mb-5 font-display text-base font-semibold uppercase tracking-[0.35em] text-white sm:text-lg"
                    >
                      {slide.eyebrow}
                    </motion.p>
                    <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-[84px]">
                      {slide.title.map((line) => (
                        <motion.span
                          key={line}
                          variants={itemVariants}
                          className="block"
                        >
                          {line}
                        </motion.span>
                      ))}
                    </h1>
                    <motion.div variants={itemVariants} className="mt-9">
                      <Link href="#" className="btn-brand text-base">
                        View More
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* arrows */}
      <HeroArrow
        dir="prev"
        onClick={() => embla?.scrollPrev()}
        className="left-4 lg:left-8"
      />
      <HeroArrow
        dir="next"
        onClick={() => embla?.scrollNext()}
        className="right-4 lg:right-8"
      />
    </section>
  );
}

function HeroArrow({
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
      aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
      onClick={onClick}
      className={cn(
        "group absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-icon transition-colors duration-300 hover:bg-white hover:text-brand lg:h-14 lg:w-14",
        className
      )}
    >
      <Icon className="h-6 w-6" strokeWidth={2.5} />
    </button>
  );
}
