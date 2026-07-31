import type { Metadata } from "next";
import { Repeat, Search, DollarSign, Bike } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { BookingForm } from "@/components/services/BookingForm";

export const metadata: Metadata = {
  title: "Trade-In",
  description: "Trade your old bike for credit towards a new one.",
};

const STEPS = [
  { icon: Bike, title: "Tell Us About It", body: "Share the details and condition of your current bike." },
  { icon: Search, title: "Get A Valuation", body: "Our experts assess it and give you a fair quote." },
  { icon: DollarSign, title: "Get Credit", body: "Apply the value towards your next Agrawal Cycles bike." },
];

export default function TradeInPage() {
  return (
    <main>
      <PageBanner
        title="Trade-In Programme"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Trade-In" }]}
      />
      <section className="section">
        <div className="container-pw">
          <div className="mx-auto max-w-2xl text-center">
            <Repeat className="mx-auto h-12 w-12 text-brand" strokeWidth={1.4} />
            <h2 className="mt-4 font-display text-4xl font-extrabold text-ink">
              Upgrade For Less
            </h2>
            <p className="mt-3 text-body">
              Give your old bike a new home and save on your next ride. Here&apos;s how it works.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-lg border border-line p-6 text-center">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <s.icon className="mx-auto mt-3 h-9 w-9 text-brand" strokeWidth={1.5} />
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-body">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-2xl rounded-lg border border-line p-8">
            <h3 className="text-center font-display text-2xl font-bold text-ink">
              Get Your Valuation
            </h3>
            <div className="mt-6">
              <BookingForm
                optionLabel="Bike Condition"
                options={["Like New", "Good", "Fair", "Well Used"]}
                cta="Request Valuation"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
