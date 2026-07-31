import type { Metadata } from "next";
import Link from "next/link";
import { Wrench, CalendarCheck, Bike, CreditCard, Repeat, Gift, Settings, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Expert bike services — repairs, test rides, custom builds and more.",
};

const SERVICES = [
  { icon: Wrench, title: "Bicycle Repair", body: "Expert diagnostics and repairs by certified technicians.", href: "/bicycle-repair" },
  { icon: CalendarCheck, title: "Service Booking", body: "Book a full service or tune-up at a time that suits you.", href: "/service-booking" },
  { icon: Bike, title: "Book A Test Ride", body: "Try before you buy — ride your dream bike first.", href: "/book-a-test-ride" },
  { icon: CreditCard, title: "Finance / EMI", body: "Spread the cost with flexible, interest-free EMI options.", href: "/finance-emi" },
  { icon: Repeat, title: "Trade-In", body: "Trade your old bike for credit towards a new one.", href: "/trade-in" },
  { icon: Gift, title: "Gift Cards", body: "The perfect gift for the rider in your life.", href: "/gift-cards" },
  { icon: Settings, title: "Custom Build", body: "Build your dream bike, component by component.", href: "/custom-build" },
];

export default function ServicesPage() {
  return (
    <main>
      <PageBanner
        title="Our Services"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="How We Help" title="Everything For Your Ride" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-lg border border-line p-8 transition-all hover:border-brand hover:shadow-card"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <s.icon className="h-7 w-7" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 text-body">{s.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-brand">
                    Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
