"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Review = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

const avatar = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=200&q=80`;

const REVIEWS: Review[] = [
  {
    name: "Leslie Alexander",
    role: "Customer",
    quote:
      "It is a long established fact that a reader will be distracted by the but the majority have suffered alteration in some form by slightly believable.",
    avatar: avatar("1494790108377-be9c29b29330"),
  },
  {
    name: "Elizabeth Bailey",
    role: "Customer",
    quote:
      "It is a long established fact that a reader will be distracted by the but the majority have suffered alteration in some form by slightly believable.",
    avatar: avatar("1534528741775-53994a69daeb"),
  },
  {
    name: "Michael Foster",
    role: "Customer",
    quote:
      "It is a long established fact that a reader will be distracted by the but the majority have suffered alteration in some form by slightly believable.",
    avatar: avatar("1500648767791-00dcc994a43e"),
  },
  {
    name: "Dianne Russell",
    role: "Customer",
    quote:
      "It is a long established fact that a reader will be distracted by the but the majority have suffered alteration in some form by slightly believable.",
    avatar: avatar("1438761681033-6461ffad8d80"),
  },
];

function pairs<T>(arr: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += 2) out.push(arr.slice(i, i + 2));
  return out;
}

export function Testimonials() {
  const pages = pairs(REVIEWS);
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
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
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-pw grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        {/* left intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
            <span className="h-px w-8 bg-brand/60" />
            Our Testimonials
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl">
            See What They Said About Client
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            Lorem Ipsum is simply dummy text of the printing typesetting industry
            lorem Ipsum has been the industry standard dummy scrambled it to make
            a type specimen book
          </p>
        </motion.div>

        {/* right carousel */}
        <div>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {pages.map((page, pi) => (
                <div key={pi} className="min-w-0 flex-[0_0_100%]">
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {page.map((r) => (
                      <div key={r.name}>
                        <div className="relative h-[70px] w-[70px] overflow-hidden rounded-full">
                          <Image
                            src={r.avatar}
                            alt={r.name}
                            fill
                            sizes="70px"
                            className="object-cover"
                          />
                        </div>
                        <h4 className="mt-4 font-display text-lg font-bold text-ink">
                          {r.name} - {r.role}
                        </h4>
                        <p className="mt-3 italic leading-relaxed text-body">
                          &ldquo;{r.quote}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            {pages.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial page ${i + 1}`}
                onClick={() => embla?.scrollTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  selected === i ? "w-6 bg-brand" : "w-2.5 bg-line"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
