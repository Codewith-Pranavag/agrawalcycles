"use client";

import { useState } from "react";
import { Package, Tag, Star, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const FEED = [
  { icon: Package, title: "Your order #PW100501 has shipped", time: "2 hours ago", unread: true },
  { icon: Tag, title: "Flash sale: 25% off all helmets this weekend", time: "1 day ago", unread: true },
  { icon: Star, title: "How was your recent purchase? Leave a review", time: "3 days ago", unread: false },
  { icon: Mail, title: "Welcome to Agrawal Cycles! Here's 10% off your first order", time: "1 week ago", unread: false },
];

const PREFS = ["Order updates", "Promotions & offers", "New arrivals", "Newsletter"];

export default function NotificationsPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    "Order updates": true,
    "Promotions & offers": true,
    "New arrivals": false,
    Newsletter: true,
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Notifications</h1>

      <ul className="mt-6 divide-y divide-line rounded-lg border border-line">
        {FEED.map((n, i) => (
          <li key={i} className={cn("flex items-start gap-4 p-4", n.unread && "bg-brand/5")}>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-brand">
              <n.icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-ink">{n.title}</p>
              <p className="text-sm text-muted">{n.time}</p>
            </div>
            {n.unread && <span className="mt-2 h-2 w-2 rounded-full bg-brand" />}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-display text-lg font-bold text-ink">Preferences</h2>
      <ul className="mt-4 space-y-3">
        {PREFS.map((p) => (
          <li key={p} className="flex items-center justify-between rounded-lg border border-line px-5 py-3.5">
            <span className="text-ink">{p}</span>
            <button
              onClick={() => setPrefs((s) => ({ ...s, [p]: !s[p] }))}
              className={cn(
                "relative h-6 w-11 rounded-full transition-colors",
                prefs[p] ? "bg-brand" : "bg-line"
              )}
              aria-label={`Toggle ${p}`}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
                  prefs[p] ? "translate-x-[22px]" : "translate-x-0.5"
                )}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
