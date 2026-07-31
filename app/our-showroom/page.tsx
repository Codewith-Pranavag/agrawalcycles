import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { STORES } from "@/lib/stores";

export const metadata: Metadata = {
  title: "Our Showroom",
  description: "Visit a Agrawal Cycles showroom near you.",
};

export default function ShowroomPage() {
  return (
    <main>
      <PageBanner
        title="Our Showrooms"
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Showroom" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="Visit Us" title="Experience Agrawal Cycles In Person" />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {STORES.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-lg border border-line transition-shadow hover:shadow-card">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={s.image} alt={s.name} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-ink">{s.name}</h3>
                    <ul className="mt-4 space-y-2 text-sm text-body">
                      <li className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-brand" /> {s.address}, {s.city}
                      </li>
                      <li className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-brand" /> {s.phone}
                      </li>
                      <li className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-brand" /> {s.hours}
                      </li>
                    </ul>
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
