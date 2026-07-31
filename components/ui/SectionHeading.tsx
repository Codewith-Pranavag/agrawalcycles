"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Centered "eyebrow + big title" heading used across homepage sections. */
export function SectionHeading({
  eyebrow,
  title,
  className,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <span
        className={cn(
          "flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand",
          align === "center" ? "justify-center" : "justify-start"
        )}
      >
        {align === "center" && <span className="h-px w-8 bg-brand/60" />}
        {eyebrow}
        <span className="h-px w-8 bg-brand/60" />
      </span>
      <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}
