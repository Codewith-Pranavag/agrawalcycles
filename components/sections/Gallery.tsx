"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Post = {
  date: string;
  category: string;
  title: string;
  image: string;
};

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const POSTS: Post[] = [
  {
    date: "12 Aug",
    category: "Cycling",
    title: "Top Tips For Your First Long Distance Ride",
    image: img("1502744688674-c619d1586c9e"),
  },
  {
    date: "08 Aug",
    category: "Maintenance",
    title: "How To Keep Your Bike In Perfect Shape",
    image: img("1571068316344-75bc76f77890"),
  },
  {
    date: "01 Aug",
    category: "Gear",
    title: "Choosing The Right Helmet For Safety",
    image: img("1541625602330-2277a4c46182"),
  },
  {
    date: "24 Jul",
    category: "Adventure",
    title: "Exploring The Best Mountain Trails",
    image: img("1485965120184-e220f721d03e"),
  },
];

export function Gallery() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    setSnaps(embla.scrollSnapList());
    onSelect();
    embla.on("select", onSelect);
    embla.on("reInit", () => setSnaps(embla.scrollSnapList()));
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-pw">
        <SectionHeading eyebrow="Our Gallery" title="From The Gallery" />

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {POSTS.map((p) => (
              <div
                key={p.title}
                className="min-w-0 flex-[0_0_100%] pr-6 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <article className="group relative overflow-hidden rounded-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* date chip */}
                    <span className="absolute left-4 top-4 z-10 rounded bg-brand px-3 py-1.5 text-center font-display text-xs font-bold uppercase leading-tight text-white">
                      {p.date}
                    </span>
                    {/* hover overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <p className="text-sm font-medium uppercase tracking-wide text-white/80">
                        {p.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-white">
                        {p.title}
                      </h3>
                      <Link
                        href="#"
                        aria-label="Read post"
                        className="mt-4 grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
                      >
                        <Plus className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {snaps.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => embla?.scrollTo(i)}
              className={
                selected === i
                  ? "h-2.5 w-6 rounded-full bg-brand transition-all duration-300"
                  : "h-2.5 w-2.5 rounded-full bg-line transition-all duration-300"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
