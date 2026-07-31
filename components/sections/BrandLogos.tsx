"use client";

import { motion } from "framer-motion";
import { Bike } from "lucide-react";

const BRANDS = [
  { name: "Cycling", sub: "Group" },
  { name: "Biker's", sub: "Adventure" },
  { name: "Biking", sub: "Tournament" },
  { name: "Bicycle", sub: "Camp" },
  { name: "Cycling", sub: "Crew" },
];

export function BrandLogos() {
  return (
    <section className="bg-surface py-14">
      <div className="container-pw">
        <div className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {BRANDS.map((b, i) => (
            <motion.div
              key={b.name + b.sub}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex items-center justify-center gap-3 text-[#b3b3b3] transition-colors duration-300 hover:text-ink"
            >
              <Bike className="h-9 w-9 shrink-0" strokeWidth={1.5} />
              <div className="leading-tight">
                <div className="font-display text-2xl font-bold">{b.name}</div>
                <div className="text-xs uppercase tracking-[0.25em]">
                  {b.sub}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
