"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Promo = {
  eyebrow: string;
  title: string;
  image: string;
};

const PROMOS: Promo[] = [
  {
    eyebrow: "New Collection",
    title: "Bicycle",
    image:
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=80",
  },
  {
    eyebrow: "Best Quality",
    title: "Speed Gear",
    image:
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=900&q=80",
  },
];

export function PromoCards() {
  return (
    <section className="bg-white pt-4 pb-8 lg:pt-6">
      <div className="container-pw grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROMOS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.12 }}
            className="group relative flex min-h-[260px] items-center overflow-hidden rounded-md bg-surface"
          >
            <div className="relative z-10 max-w-[55%] p-8 lg:p-10">
              <p className="mb-2 text-sm font-medium uppercase tracking-wide text-body">
                {p.eyebrow}
              </p>
              <h3 className="font-display text-4xl font-extrabold leading-none text-ink lg:text-5xl">
                {p.title}
              </h3>
              <Link href="#" className="btn-brand mt-7">
                Shop Now
              </Link>
            </div>
            <div className="absolute inset-y-0 right-0 w-[62%]">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width:768px) 60vw, 30vw"
                className="object-cover object-left transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
