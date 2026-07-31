import type { Metadata } from "next";
import { MapPin, Briefcase, Heart, TrendingUp, Users } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Agrawal Cycles team and help shape the future of cycling.",
};

const PERKS = [
  { icon: Heart, title: "Health & Wellness", body: "Comprehensive health cover and a wellness allowance." },
  { icon: TrendingUp, title: "Grow With Us", body: "Real progression paths and a learning budget." },
  { icon: Users, title: "Great Culture", body: "A supportive, rider-obsessed team that has fun." },
];

const JOBS = [
  { title: "Senior Bike Technician", dept: "Workshop", location: "Mathura, UP", type: "Full-time" },
  { title: "E-commerce Manager", dept: "Digital", location: "Remote", type: "Full-time" },
  { title: "Showroom Sales Associate", dept: "Retail", location: "Mathura, UP", type: "Part-time" },
  { title: "Content & Social Lead", dept: "Marketing", location: "Remote", type: "Full-time" },
];

export default function CareersPage() {
  return (
    <main>
      <PageBanner
        title="Careers"
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="Join Us" title="Build Your Career At Agrawal Cycles" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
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

      <section className="section bg-surface">
        <div className="container-pw mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold text-ink">Open Positions</h2>
          <ul className="mt-8 space-y-4">
            {JOBS.map((j) => (
              <li key={j.title} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-white p-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{j.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {j.dept}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {j.location}</span>
                    <span>{j.type}</span>
                  </div>
                </div>
                <Button size="sm">Apply Now</Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
