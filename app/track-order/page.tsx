"use client";

import { useState } from "react";
import { PackageCheck, Package, Truck, Home, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";

const STEPS = [
  { icon: PackageCheck, label: "Order Confirmed", time: "Aug 22, 9:14 AM" },
  { icon: Package, label: "Processing", time: "Aug 22, 2:30 PM" },
  { icon: Truck, label: "Out For Delivery", time: "Aug 24, 8:05 AM" },
  { icon: Home, label: "Delivered", time: "Expected Aug 24" },
];

export default function TrackOrderPage() {
  const [tracking, setTracking] = useState(false);
  const current = 2; // 0-indexed step in progress

  return (
    <main>
      <PageBanner
        title="Track Your Order"
        crumbs={[{ label: "Home", href: "/" }, { label: "Track Order" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTracking(true);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input className="field flex-1" placeholder="Enter your order ID (e.g. PW100501)" defaultValue="PW100501" />
            <Button type="submit">
              <Search className="h-4 w-4" /> Track
            </Button>
          </form>

          {tracking && (
            <div className="mt-12">
              <div className="rounded-lg border border-line p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <p className="font-display text-lg font-bold text-ink">Order #PW100501</p>
                    <p className="text-sm text-muted">Estimated delivery: Aug 24, 2025</p>
                  </div>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand">
                    Out For Delivery
                  </span>
                </div>

                <ol className="mt-6 space-y-8">
                  {STEPS.map((s, i) => {
                    const done = i <= current;
                    return (
                      <li key={s.label} className="relative flex gap-4">
                        {i < STEPS.length - 1 && (
                          <span
                            className={cn(
                              "absolute left-[22px] top-11 h-[calc(100%+12px)] w-0.5",
                              i < current ? "bg-brand" : "bg-line"
                            )}
                          />
                        )}
                        <div
                          className={cn(
                            "grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 transition-colors",
                            done ? "border-brand bg-brand text-white" : "border-line text-muted"
                          )}
                        >
                          <s.icon className="h-5 w-5" />
                        </div>
                        <div className="pt-1.5">
                          <p className={cn("font-display font-semibold", done ? "text-ink" : "text-muted")}>
                            {s.label}
                          </p>
                          <p className="text-sm text-muted">{s.time}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
