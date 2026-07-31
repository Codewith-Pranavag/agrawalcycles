import type { Metadata } from "next";
import { Newspaper, Download, ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Press",
  description: "Press coverage, media resources and brand assets.",
};

const COVERAGE = [
  { outlet: "CyclingWeekly", title: "Agrawal Cycles named Retailer of the Year", date: "June 2025" },
  { outlet: "The Verge", title: "How Agrawal Cycles is redefining the online bike store", date: "April 2025" },
  { outlet: "BikeRadar", title: "Best places to buy a bike in 2025", date: "March 2025" },
  { outlet: "Forbes", title: "The startup putting service back into cycling retail", date: "January 2025" },
];

export default function PressPage() {
  return (
    <main>
      <PageBanner
        title="Press & Media"
        crumbs={[{ label: "Home", href: "/" }, { label: "Press" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="In The News" title="Press Coverage" />
          <div className="mx-auto mt-12 max-w-3xl">
            <ul className="space-y-4">
              {COVERAGE.map((c) => (
                <li key={c.title} className="group flex items-center gap-4 rounded-lg border border-line p-6 transition-colors hover:border-brand">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface text-brand">
                    <Newspaper className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-brand">{c.outlet} · {c.date}</p>
                    <h3 className="font-display text-lg font-bold text-ink">{c.title}</h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-brand" />
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-lg bg-surface p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-ink">Media Enquiries</h3>
              <p className="mt-2 text-body">
                For interviews, assets or press enquiries, download our press kit or
                get in touch.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button><Download className="h-4 w-4" /> Download Press Kit</Button>
                <Button href="/contact" variant="outline">Contact Us</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
