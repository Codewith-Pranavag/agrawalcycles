"use client";

import { useState } from "react";
import { CreditCard, Percent, CalendarClock, ShieldCheck } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TENURES = [3, 6, 9, 12, 18, 24];
const PERKS = [
  { icon: Percent, title: "0% Interest", body: "Interest-free EMIs on eligible products." },
  { icon: CalendarClock, title: "Flexible Tenure", body: "Choose from 3 to 24 months." },
  { icon: ShieldCheck, title: "Secure & Simple", body: "Quick approval, no hidden fees." },
];

export default function FinanceEmiPage() {
  const [amount, setAmount] = useState(1200);
  const [tenure, setTenure] = useState(12);
  const monthly = amount / tenure;

  return (
    <main>
      <PageBanner
        title="Finance / EMI"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Finance" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="Buy Now, Pay Later" title="EMI Calculator" />

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
            <div className="rounded-lg border border-line p-8">
              <label className="block">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink">Bike Price</span>
                  <span className="font-display text-lg font-bold text-brand">
                    {formatPrice(amount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={5000}
                  step={50}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="mt-3 w-full accent-brand"
                />
                <div className="mt-1 flex justify-between text-xs text-muted">
                  <span>$200</span>
                  <span>$5,000</span>
                </div>
              </label>

              <div className="mt-8">
                <span className="font-medium text-ink">Tenure (months)</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TENURES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTenure(t)}
                      className={`grid h-11 w-14 place-items-center rounded-md border font-display font-semibold transition-colors ${
                        tenure === t
                          ? "border-brand bg-brand text-white"
                          : "border-line text-ink hover:border-brand"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-lg bg-ink p-8 text-center text-white">
              <p className="text-sm uppercase tracking-wide text-white/70">Monthly Payment</p>
              <p className="mt-2 font-display text-4xl font-extrabold">
                {formatPrice(monthly)}
              </p>
              <p className="mt-1 text-sm text-white/70">
                for {tenure} months · 0% interest
              </p>
              <div className="mt-6 border-t border-white/10 pt-4 text-sm text-white/70">
                Total payable: <span className="font-semibold text-white">{formatPrice(amount)}</span>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-lg border border-line p-6 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand">
                  <p.icon className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
