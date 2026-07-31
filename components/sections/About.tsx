"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function About() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-pw">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* left column: heading + tall image */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-8 bg-brand/60" />
                About Us
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl">
                We Are The Best Shop &amp; Repair Bicycles
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
              className="relative mt-8 aspect-[4/5] w-full overflow-hidden rounded-md"
            >
              <Image
                src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=80"
                alt="Inside our bicycle repair shop"
                fill
                sizes="(max-width:1024px) 100vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* right column: paragraph + button + image */}
          <div className="flex flex-col">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="text-lg leading-relaxed text-body"
            >
              There are many variations of passages of lorem Ipsum available more
              but the majority have suffered alteration in some form by injected
              look believable If you are going to use a passage of lorem Ipsum you
              use the middle of text.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
              className="mt-8"
            >
              <Link href="#" className="btn-brand">
                More About Us
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.15 }}
              className="relative mt-10 aspect-[16/12] w-full overflow-hidden rounded-md"
            >
              <Image
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
                alt="Technician repairing a bicycle"
                fill
                sizes="(max-width:1024px) 100vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
