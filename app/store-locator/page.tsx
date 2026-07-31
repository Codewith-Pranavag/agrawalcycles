import type { Metadata } from "next";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { STORES } from "@/lib/stores";

export const metadata: Metadata = {
  title: "Store Locator",
  description: "Find your nearest Agrawal Cycles store.",
};

export default function StoreLocatorPage() {
  return (
    <main>
      <PageBanner
        title="Store Locator"
        crumbs={[{ label: "Home", href: "/" }, { label: "Store Locator" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
          <div>
            <div className="relative mb-5">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input className="field pl-11" placeholder="Search by city or ZIP…" />
            </div>
            <ul className="space-y-4">
              {STORES.map((s) => (
                <li key={s.name} className="rounded-lg border border-line p-5 transition-colors hover:border-brand">
                  <h3 className="font-display text-lg font-bold text-ink">{s.name}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-body">
                    <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" /> {s.address}, {s.city}</li>
                    <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand" /> {s.phone}</li>
                    <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand" /> {s.hours}</li>
                  </ul>
                  <a
                    href={s.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-[500px] overflow-hidden rounded-lg border border-line">
            <iframe
              title="Store map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.655%2C27.505%2C77.685%2C27.525&layer=mapnik&marker=27.5154512%2C77.6689246"
              className="h-full min-h-[500px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
