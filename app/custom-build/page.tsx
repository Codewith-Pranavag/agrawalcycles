"use client";

import { useState } from "react";
import { Settings, Check } from "lucide-react";
import { toast } from "sonner";
import { cn, formatPrice } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";

const STEPS = [
  { key: "frame", label: "Frame", options: [
    { name: "Aluminium Alloy", price: 600 },
    { name: "Carbon Fibre", price: 1400 },
    { name: "Titanium", price: 2200 },
  ]},
  { key: "groupset", label: "Groupset", options: [
    { name: "Shimano 105", price: 500 },
    { name: "Shimano Ultegra", price: 900 },
    { name: "SRAM Red eTap", price: 1800 },
  ]},
  { key: "wheels", label: "Wheelset", options: [
    { name: "Alloy Clincher", price: 300 },
    { name: "Carbon 40mm", price: 900 },
    { name: "Carbon 60mm Aero", price: 1500 },
  ]},
  { key: "finish", label: "Finish", options: [
    { name: "Matte Black", price: 0 },
    { name: "Racing Red", price: 80 },
    { name: "Custom Paint", price: 250 },
  ]},
] as const;

export default function CustomBuildPage() {
  const [selected, setSelected] = useState<Record<string, number>>({
    frame: 0, groupset: 0, wheels: 0, finish: 0,
  });

  const total = STEPS.reduce(
    (sum, step) => sum + step.options[selected[step.key]].price,
    0
  );

  return (
    <main>
      <PageBanner
        title="Custom Build"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Custom Build" }]}
      />
      <section className="section">
        <div className="container-pw grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex items-center gap-3">
              <Settings className="h-8 w-8 text-brand" strokeWidth={1.5} />
              <h2 className="font-display text-3xl font-extrabold text-ink">
                Build Your Dream Bike
              </h2>
            </div>
            <p className="mt-2 text-body">
              Configure every component and watch your price update in real time.
            </p>

            <div className="mt-8 space-y-8">
              {STEPS.map((step) => (
                <div key={step.key}>
                  <h3 className="mb-3 font-display text-lg font-bold text-ink">
                    {step.label}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {step.options.map((opt, i) => {
                      const active = selected[step.key] === i;
                      return (
                        <button
                          key={opt.name}
                          onClick={() => setSelected((s) => ({ ...s, [step.key]: i }))}
                          className={cn(
                            "relative rounded-lg border-2 p-4 text-left transition-colors",
                            active ? "border-brand bg-brand/5" : "border-line hover:border-brand/40"
                          )}
                        >
                          {active && (
                            <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                          <p className="font-medium text-ink">{opt.name}</p>
                          <p className="mt-1 text-sm text-brand">
                            {opt.price === 0 ? "Included" : `+ ${formatPrice(opt.price)}`}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-fit lg:sticky lg:top-28">
            <div className="rounded-lg border border-line p-6">
              <h3 className="font-display text-xl font-bold text-ink">Your Build</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {STEPS.map((step) => (
                  <li key={step.key} className="flex justify-between">
                    <span className="text-muted">{step.label}</span>
                    <span className="text-right font-medium text-ink">
                      {step.options[selected[step.key]].name}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-display text-lg font-bold text-ink">Total</span>
                <span className="font-display text-2xl font-bold text-brand">
                  {formatPrice(total)}
                </span>
              </div>
              <Button
                className="mt-6 w-full"
                onClick={() => toast.success("Custom build saved to your cart!")}
              >
                Add To Cart
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
