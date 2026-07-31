"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const BG =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ParallaxBanner() {
  return (
    <section
      className="relative flex min-h-[440px] items-center justify-center bg-cover bg-fixed bg-center lg:min-h-[560px]"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="absolute inset-0 bg-black/55" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="container-pw relative flex flex-col items-center text-center"
      >
        <motion.p
          variants={item}
          className="mb-5 font-display text-base font-semibold uppercase tracking-[0.35em] text-white/90"
        >
          Exclusive Bicycle
        </motion.p>
        <motion.h2
          variants={item}
          className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-[70px]"
        >
          Unleash The Thrill Of The Open Road!
        </motion.h2>
        <motion.div variants={item} className="mt-9">
          <Link href="#" className="btn-brand text-base">
            View More
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
