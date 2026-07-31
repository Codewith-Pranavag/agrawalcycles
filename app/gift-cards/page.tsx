"use client";

import { useState } from "react";
import { Gift } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, cn } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";

const AMOUNTS = [25, 50, 100, 200, 500];
const DESIGNS = [
  "from-brand to-brand-dark",
  "from-ink to-[#3a4750]",
  "from-[#2563EB] to-[#1e3a8a]",
];

export default function GiftCardsPage() {
  const [amount, setAmount] = useState(100);
  const [design, setDesign] = useState(0);

  return (
    <main>
      <PageBanner
        title="Gift Cards"
        crumbs={[{ label: "Home", href: "/" }, { label: "Gift Cards" }]}
      />
      <section className="section">
        <div className="container-pw grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* preview */}
          <div>
            <div
              className={cn(
                "relative flex aspect-[1.6/1] flex-col justify-between rounded-2xl bg-gradient-to-br p-8 text-white shadow-card",
                DESIGNS[design]
              )}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center">
                  <span className="rounded-md bg-white/20 px-2 py-0.5 font-display text-lg font-extrabold">Agrawal</span>
                  <span className="ml-1 font-display text-lg font-extrabold">Cycles</span>
                </span>
                <Gift className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm text-white/70">Gift Card</p>
                <p className="font-display text-4xl font-extrabold">{formatPrice(amount)}</p>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              {DESIGNS.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setDesign(i)}
                  className={cn(
                    "h-12 w-20 rounded-lg bg-gradient-to-br transition-transform",
                    d,
                    design === i && "ring-2 ring-brand ring-offset-2"
                  )}
                  aria-label={`Design ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* form */}
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink">
              Give The Gift Of Cycling
            </h2>
            <p className="mt-2 text-body">
              Digital gift cards delivered instantly by email — perfect for any
              occasion.
            </p>

            <div className="mt-6">
              <span className="font-medium text-ink">Choose Amount</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(a)}
                    className={cn(
                      "rounded-md border px-5 py-2.5 font-display font-semibold transition-colors",
                      amount === a ? "border-brand bg-brand text-white" : "border-line text-ink hover:border-brand"
                    )}
                  >
                    {formatPrice(a)}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Gift card added to cart!");
              }}
              className="mt-6 space-y-4"
            >
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Recipient Email</span>
                <input type="email" required className="field" placeholder="recipient@example.com" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Personal Message</span>
                <textarea rows={3} className="field resize-none" placeholder="Happy riding!" />
              </label>
              <Button type="submit" className="w-full sm:w-auto">
                Add Gift Card — {formatPrice(amount)}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
