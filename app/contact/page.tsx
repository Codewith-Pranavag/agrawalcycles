import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Agrawal Cycles team — we're here to help.",
};

const INFO = [
  { icon: MapPin, title: "Visit Us", lines: ["Two branches in", "Mathura, Uttar Pradesh"] },
  { icon: Phone, title: "Call Us", lines: ["+91 90000 00000", "Mon–Sun, 10am–8pm"] },
  { icon: Mail, title: "Email Us", lines: ["info@agrawalcycles.com", "support@agrawalcycles.com"] },
  { icon: Clock, title: "Opening Hours", lines: ["Mon–Sun: 10am–8pm", "Open all week"] },
];

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        title="Contact Us"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section">
        <div className="container-pw">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INFO.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-line p-6 text-center transition-shadow hover:shadow-card"
              >
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-brand">
                  <item.icon className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                {item.lines.map((l) => (
                  <p key={l} className="text-sm text-body">
                    {l}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-ink">
                Send Us A Message
              </h2>
              <p className="mt-2 text-body">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
            <div className="min-h-[420px] overflow-hidden rounded-lg border border-line">
              <iframe
                title="Agrawal Cycles store location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.655%2C27.505%2C77.685%2C27.525&layer=mapnik&marker=27.5154512%2C77.6689246"
                className="h-full min-h-[420px] w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
