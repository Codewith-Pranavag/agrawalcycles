"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  className?: string;
}) {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  return (
    <div
      className={cn(
        "inline-flex items-center border border-line",
        className
      )}
    >
      <button
        aria-label="Decrease quantity"
        onClick={() => set(value - 1)}
        className="grid h-11 w-11 place-items-center text-ink transition-colors hover:bg-surface"
      >
        <Minus className="h-4 w-4" />
      </button>
      <input
        aria-label="Quantity"
        value={value}
        onChange={(e) => set(parseInt(e.target.value) || min)}
        className="h-11 w-12 border-x border-line bg-transparent text-center font-display font-semibold text-ink outline-none"
      />
      <button
        aria-label="Increase quantity"
        onClick={() => set(value + 1)}
        className="grid h-11 w-11 place-items-center text-ink transition-colors hover:bg-surface"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
