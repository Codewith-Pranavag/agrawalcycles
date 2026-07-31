"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send,
} from "lucide-react";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Showroom", href: "/our-showroom" },
      { label: "Contact Us", href: "/contact" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  {
    title: "My Account",
    links: [
      { label: "My Orders", href: "/account/orders" },
      { label: "My Wishlist", href: "/wishlist" },
      { label: "Track Order", href: "/track-order" },
      { label: "My Addresses", href: "/account/addresses" },
      { label: "Returns", href: "/return-policy" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Mountain Bikes", href: "/category/mountain-bikes" },
      { label: "Road Bikes", href: "/category/road-bikes" },
      { label: "Bicycle Parts", href: "/category/bicycle-parts" },
      { label: "Accessories", href: "/accessories" },
      { label: "Helmets", href: "/helmets" },
    ],
  },
];

const SOCIALS = [Facebook, Twitter, Instagram, Youtube];

export function Footer() {
  return (
    <footer className="bg-[#1b2127] text-white/70">
      {/* newsletter */}
      <div className="border-b border-white/10">
        <div className="container-pw flex flex-col items-center justify-between gap-6 py-9 lg:flex-row">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Join Our Newsletter
            </h3>
            <p className="mt-1 text-sm">
              Get the latest deals and cycling tips straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center overflow-hidden rounded-md bg-white"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="h-12 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="flex h-12 items-center gap-2 bg-brand px-5 font-display text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark"
            >
              <Send className="h-4 w-4" />
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* main */}
      <div className="container-pw grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <span className="inline-flex select-none items-center">
            <span className="rounded-md bg-brand px-2.5 py-1 font-display text-[26px] font-extrabold leading-none text-white">
              Agrawal
            </span>
            <span className="ml-1.5 font-display text-[26px] font-extrabold leading-none text-white">
              Cycles
            </span>
          </span>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Agrawal Cycles is Mathura&apos;s trusted bicycle store — offering premium
            bikes, parts and accessories with expert service for every kind of rider.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>Two branches in Mathura, Uttar Pradesh</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-brand" /> +91 90000 00000
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-brand" /> info@agrawalcycles.com
            </li>
          </ul>
        </div>

        {COLS.map((col) => (
          <div key={col.title}>
            <h4 className="mb-5 font-display text-lg font-bold text-white">
              {col.title}
            </h4>
            <ul className="space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-block transition-all hover:pl-1 hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-pw flex flex-col items-center justify-between gap-4 py-6 text-sm sm:flex-row">
          <p>
            © 2026 Agrawal Cycles. All Rights Reserved. | Designed &amp; Developed by
            BhuOne Labs
          </p>
          <div className="flex items-center gap-3">
            {SOCIALS.map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
