"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/Button";

function useCountdown(days: number) {
  const [target] = useState(() => Date.now() + days * 86_400_000);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff % 86_400_000) / 3_600_000),
    m: Math.floor((diff % 3_600_000) / 60_000),
    s: Math.floor((diff % 60_000) / 1000),
  };
}

export default function ComingSoonPage() {
  const { d, h, m, s } = useCountdown(30);
  const units = [
    { label: "Days", value: d },
    { label: "Hours", value: h },
    { label: "Minutes", value: m },
    { label: "Seconds", value: s },
  ];

  return (
    <main
      className="relative flex min-h-[calc(100vh-120px)] items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80)",
      }}
    >
      <div className="absolute inset-0 bg-ink/80" />
      <div className="container-pw relative text-center text-white">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 text-sm font-semibold uppercase tracking-wide">
          <Rocket className="h-4 w-4" /> Coming Soon
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
          Something Big Is Rolling In
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          Our next-generation collection is almost here. Sign up to be the first
          to know when it drops.
        </p>

        <div className="mt-10 flex justify-center gap-3 sm:gap-5">
          {units.map((u) => (
            <div
              key={u.label}
              className="grid h-20 w-20 place-items-center rounded-lg bg-white/10 backdrop-blur sm:h-24 sm:w-24"
            >
              <span className="font-display text-3xl font-extrabold sm:text-4xl">
                {String(u.value).padStart(2, "0")}
              </span>
              <span className="text-xs uppercase tracking-wide text-white/70">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("You're on the list! We'll be in touch.");
          }}
          className="mx-auto mt-10 flex max-w-md gap-2"
        >
          <input
            type="email"
            required
            placeholder="Your email"
            className="h-12 flex-1 rounded-md bg-white px-4 text-ink outline-none"
          />
          <Button type="submit">Notify Me</Button>
        </form>
      </div>
    </main>
  );
}
