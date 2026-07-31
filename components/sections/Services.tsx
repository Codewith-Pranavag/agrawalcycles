"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Service = {
  label: string;
  title: string;
  image: string;
};

const SERVICES: Service[] = [
  {
    label: "Bike Technicians",
    title: "Part Replacement",
    image:
      "https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=700&q=80",
  },
  {
    label: "Bike Technicians",
    title: "Bike Maintenance",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80",
  },
  {
    label: "Bike Technicians",
    title: "Damage Appraisal",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=700&q=80",
  },
  {
    label: "Bike Technicians",
    title: "E-Bike Test",
    image:
      "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=700&q=80",
  },
];

export function Services() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-pw">
        <SectionHeading eyebrow="Our Services" title="Full Service Shop" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
            >
              <ServiceCard {...s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ label, title, image }: Service) {
  return (
    <Link
      href="#"
      className="group relative block aspect-[3/4] overflow-hidden rounded-md"
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
      />
      {/* bottom-to-top dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="flex items-center gap-2 text-sm font-medium text-white/85">
          <span className="h-px w-6 bg-white/70" />
          {label}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-white transition-transform duration-500 group-hover:-translate-y-0.5">
          {title}
        </h3>
      </div>
    </Link>
  );
}
