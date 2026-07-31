import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { BookingForm } from "@/components/services/BookingForm";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Service Booking",
  description: "Book a professional bike service or tune-up.",
};

const PACKAGES = [
  { name: "Basic Tune-up", price: 39, items: ["Gear & brake adjustment", "Tyre pressure check", "Safety inspection"] },
  { name: "Standard Service", price: 79, items: ["Everything in Basic", "Drivetrain clean & lube", "Wheel truing", "Bolt torque check"], featured: true },
  { name: "Premium Overhaul", price: 149, items: ["Everything in Standard", "Full strip & rebuild", "New cables & housing", "Deep clean & polish"] },
];

export default function ServiceBookingPage() {
  return (
    <main>
      <PageBanner
        title="Service Booking"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Booking" }]}
      />
      <section className="section">
        <div className="container-pw">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((p) => (
              <div
                key={p.name}
                className={`rounded-lg border p-8 ${
                  p.featured ? "border-brand shadow-card" : "border-line"
                }`}
              >
                {p.featured && (
                  <span className="mb-3 inline-block rounded bg-brand px-3 py-1 text-xs font-bold uppercase text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-ink">{p.name}</h3>
                <p className="mt-2 font-display text-3xl font-extrabold text-brand">
                  {formatPrice(p.price)}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-2xl">
            <h2 className="text-center font-display text-3xl font-extrabold text-ink">
              Schedule Your Service
            </h2>
            <div className="mt-8 rounded-lg border border-line p-8">
              <BookingForm
                optionLabel="Service Package"
                options={PACKAGES.map((p) => `${p.name} — ${formatPrice(p.price)}`)}
                cta="Book Service"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
