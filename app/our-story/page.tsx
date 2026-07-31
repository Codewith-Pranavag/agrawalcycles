import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The journey behind Agrawal Cycles — from a garage to a cycling institution.",
};

const TIMELINE = [
  { year: "2013", title: "The Beginning", body: "Agrawal Cycles started in a small garage with two friends and a shared obsession with bikes." },
  { year: "2016", title: "First Showroom", body: "We opened our first showroom, bringing our hands-on service to the community." },
  { year: "2019", title: "Going Online", body: "Our online store launched, putting premium bikes within reach of riders everywhere." },
  { year: "2022", title: "Award-Winning Service", body: "Recognised nationally for outstanding customer service and workshop quality." },
  { year: "2025", title: "Today", body: "Thousands of happy riders later, we're still driven by the same simple mission." },
];

export default function OurStoryPage() {
  return (
    <main>
      <PageBanner
        title="Our Story"
        crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our Story" }]}
      />

      <section className="section">
        <div className="container-pw grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=80"
              alt="Our workshop"
              fill
              sizes="(max-width:1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl font-extrabold text-ink">
              A Passion That Became A Purpose
            </h2>
            <p className="mt-4 leading-relaxed text-body">
              What began as a weekend hobby quickly grew into something bigger. We
              realised that riders everywhere were looking for the same thing we
              were: honest advice, quality products and service you can trust.
            </p>
            <p className="mt-4 leading-relaxed text-body">
              Over a decade later, that belief still drives everything we do. We&apos;re
              riders first — and we build the store we&apos;d want to shop at.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-pw mx-auto max-w-3xl">
          <h2 className="text-center font-display text-4xl font-extrabold text-ink">
            Our Journey
          </h2>
          <div className="mt-12 space-y-8">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand font-display font-bold text-white">
                      {t.year}
                    </span>
                    {i < TIMELINE.length - 1 && <span className="mt-2 h-full w-0.5 flex-1 bg-line" />}
                  </div>
                  <div className="pb-6">
                    <h3 className="font-display text-xl font-bold text-ink">{t.title}</h3>
                    <p className="mt-2 text-body">{t.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
