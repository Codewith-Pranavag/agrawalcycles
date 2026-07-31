import Link from "next/link";
import { MapPin, Phone, Mail, ChevronDown } from "lucide-react";
import { TOPBAR } from "./nav-data";

function Divider() {
  return <span className="hidden h-4 w-px bg-line lg:block" />;
}

/** Thin utility bar above the main header (address / phone / mail + account links). */
export function TopBar() {
  return (
    <div className="hidden border-b border-line bg-white lg:block">
      <div className="container-pw flex h-11 items-center justify-between text-[13px] text-body">
        {/* left: contact info */}
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand" strokeWidth={2} />
            {TOPBAR.address}
          </span>
          <Divider />
          <a
            href={`tel:${TOPBAR.phone}`}
            className="flex items-center gap-2 transition-colors hover:text-brand"
          >
            <Phone className="h-4 w-4 text-brand" strokeWidth={2} />
            {TOPBAR.phone}
          </a>
          <Divider />
          <a
            href={`mailto:${TOPBAR.email}`}
            className="flex items-center gap-2 transition-colors hover:text-brand"
          >
            <Mail className="h-4 w-4 text-brand" strokeWidth={2} />
            {TOPBAR.email}
          </a>
        </div>

        {/* right: account / locale */}
        <div className="flex items-center gap-4">
          {TOPBAR.links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="transition-colors hover:text-brand"
            >
              {l.label}
            </Link>
          ))}
          <Divider />
          <button className="flex items-center gap-1.5 transition-colors hover:text-brand">
            <span className="text-base leading-none">🇺🇸</span>
            English
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <Divider />
          <button className="flex items-center gap-1 transition-colors hover:text-brand">
            $ USD
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
