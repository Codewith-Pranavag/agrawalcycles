import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, MapPin, Clock } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Events",
  description: "Group rides, launches and community events from Agrawal Cycles.",
};

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

const EVENTS = [
  { title: "Weekend Group Ride", date: "Sat, Sep 6", time: "7:00 AM", location: "Main Branch, Mathura", image: img("1471506480208-91b3a4cc78be"), tag: "Community" },
  { title: "E-Bike Launch Party", date: "Fri, Sep 12", time: "6:00 PM", location: "Agrawal Cycle Store, Mathura", image: img("1571333250630-f0230c320b6d"), tag: "Launch" },
  { title: "Beginner MTB Skills Clinic", date: "Sun, Sep 21", time: "9:00 AM", location: "Vrindavan Road, Mathura", image: img("1576435728678-68d0fbf94e91"), tag: "Workshop" },
  { title: "Charity Century Ride", date: "Sat, Oct 4", time: "6:30 AM", location: "Yamuna Expressway, Mathura", image: img("1485965120184-e220f721d03e"), tag: "Charity" },
];

export default function EventsPage() {
  return (
    <main>
      <PageBanner
        title="Events"
        crumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
      />
      <section className="section">
        <div className="container-pw">
          <SectionHeading eyebrow="What's On" title="Upcoming Events" />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {EVENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <div className="group overflow-hidden rounded-lg border border-line transition-shadow hover:shadow-card">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={e.image} alt={e.title} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded bg-brand px-3 py-1 text-xs font-bold uppercase text-white">
                      {e.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-ink">{e.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-body">
                      <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand" /> {e.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" /> {e.time}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" /> {e.location}</span>
                    </div>
                    <Button size="sm" className="mt-5">Register</Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
