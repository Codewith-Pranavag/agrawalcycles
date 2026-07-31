import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { BookingForm } from "@/components/services/BookingForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Bicycle Repair",
  description: "Certified technicians for all your bike repair needs.",
};

const POINTS = [
  "Full diagnostic assessment",
  "Genuine replacement parts",
  "Same-day service available",
  "90-day repair warranty",
];

export default function BicycleRepairPage() {
  return (
    <main>
      <PageBanner
        title="Bicycle Repair"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Repair" }]}
      />
      <section className="section">
        <div className="container-pw grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
              alt="Technician repairing a bike"
              fill
              sizes="(max-width:1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand/60" /> Repair Service
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-ink">
              Get Your Bike Ride-Ready
            </h2>
            <p className="mt-4 text-body">
              From a quick fix to a full overhaul, our certified technicians treat
              every bike like their own. Book a repair and ride with confidence.
            </p>
            <ul className="mt-6 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-body">
                  <Check className="h-5 w-5 text-brand" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-pw mx-auto max-w-2xl">
          <h2 className="text-center font-display text-3xl font-extrabold text-ink">
            Book A Repair
          </h2>
          <div className="mt-8 rounded-lg bg-white p-8 shadow-card">
            <BookingForm
              optionLabel="Repair Type"
              options={["Puncture Repair", "Brake Service", "Gear Tune-up", "Full Service", "Wheel Truing", "Other"]}
              cta="Book Repair"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
