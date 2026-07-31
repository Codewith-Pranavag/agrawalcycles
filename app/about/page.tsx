import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Bike, Wrench, Target, Heart, Leaf } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the Agrawal Cycles story — a premium bicycle store built by riders, for riders.",
};

const STATS = [
  { icon: Bike, value: "25k+", label: "Bikes Sold" },
  { icon: Users, value: "18k+", label: "Happy Riders" },
  { icon: Award, value: "12", label: "Years Experience" },
  { icon: Wrench, value: "40+", label: "Expert Technicians" },
];

const VALUES = [
  { icon: Target, title: "Quality First", body: "We only stock products we'd ride ourselves — rigorously tested and built to last." },
  { icon: Heart, title: "Rider Focused", body: "Every decision we make starts with one question: what's best for the rider?" },
  { icon: Leaf, title: "Sustainable", body: "We're committed to greener mobility and responsible, low-impact operations." },
];

export default function AboutPage() {
  return (
    <main>
      <PageBanner
        title="About Agrawal Cycles"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* intro */}
      <section className="section">
        <div className="container-pw grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=900&q=80"
              alt="Inside the Agrawal Cycles workshop"
              fill
              sizes="(max-width:1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <span className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand/60" /> Our Story
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Built By Riders, For Riders
            </h2>
            <p className="mt-6 leading-relaxed text-body">
              Agrawal Cycles began in a small garage with a simple belief: that a great
              bike can change your life. Over a decade later, we&apos;ve grown into
              one of the most trusted names in cycling — but our obsession with
              quality and service has never changed.
            </p>
            <p className="mt-4 leading-relaxed text-body">
              From weekend explorers to seasoned racers, we&apos;re here to help
              every rider find their perfect ride and keep it running for years to
              come.
            </p>
            <Button href="/our-story" className="mt-8">
              Read Our Full Story
            </Button>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="bg-ink py-16">
        <div className="container-pw grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center text-white">
              <s.icon className="mx-auto h-10 w-10 text-brand" strokeWidth={1.5} />
              <p className="mt-4 font-display text-4xl font-extrabold">{s.value}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-white/70">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* values */}
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="What We Stand For" title="Our Core Values" />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 0.12}
                className="rounded-lg border border-line p-8 text-center transition-shadow hover:shadow-card"
              >
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand/10 text-brand">
                  <v.icon className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-body">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative bg-cover bg-fixed bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-ink/75" />
        <div className="container-pw relative py-20 text-center">
          <h2 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
            Ready To Find Your Ride?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Visit a showroom, book a test ride, or explore our full range online.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/shop">Shop Now</Button>
            <Button href="/book-a-test-ride" variant="outline" className="border-white text-white hover:bg-white hover:text-ink">
              Book A Test Ride
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
