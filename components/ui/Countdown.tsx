"use client";

import { useEffect, useState } from "react";

function box(value: number, label: string) {
  return (
    <div className="flex min-w-[46px] flex-col items-center bg-white px-1.5 py-1.5 text-center shadow-sm">
      <span className="font-display text-[15px] font-bold leading-none text-ink">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-muted">
        {label}
      </span>
    </div>
  );
}

/** Deal countdown that overlaps the bottom of a product image. */
export function Countdown({ days }: { days: number }) {
  const [target] = useState(() => Date.now() + days * 86_400_000);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
      {box(d, "Days")}
      {box(h, "Hrs")}
      {box(m, "Min")}
      {box(s, "Sec")}
    </div>
  );
}
