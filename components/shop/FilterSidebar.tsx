"use client";

import { Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { FilterState, Facets } from "./filter-types";

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line py-6 first:pt-0">
      <h4 className="mb-4 font-display text-base font-bold uppercase tracking-wide text-ink">
        {title}
      </h4>
      {children}
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
  suffix,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  suffix?: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-[15px] text-body transition-colors hover:text-ink">
      <span
        className={cn(
          "grid h-[18px] w-[18px] place-items-center rounded border transition-colors",
          checked ? "border-brand bg-brand" : "border-line bg-white"
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-3 w-3 fill-white">
            <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.6" fill="none" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex-1">{label}</span>
      {suffix}
    </label>
  );
}

export function FilterSidebar({
  facets,
  state,
  setState,
  onClear,
}: {
  facets: Facets;
  state: FilterState;
  setState: (updater: (s: FilterState) => FilterState) => void;
  onClear: () => void;
}) {
  const toggle = (key: "categories" | "brands" | "colors" | "sizes", value: string) =>
    setState((s) => ({
      ...s,
      [key]: s[key].includes(value)
        ? s[key].filter((v) => v !== value)
        : [...s[key], value],
    }));

  return (
    <aside className="space-y-0">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-display text-xl font-bold text-ink">Filter By</h3>
        <button
          onClick={onClear}
          className="text-sm font-medium text-brand transition-colors hover:text-brand-dark"
        >
          Clear all
        </button>
      </div>

      <Group title="Categories">
        {facets.categories.map((c) => (
          <Check
            key={c.slug}
            label={c.name}
            checked={state.categories.includes(c.slug)}
            onChange={() => toggle("categories", c.slug)}
          />
        ))}
      </Group>

      <Group title="Price">
        <div className="mb-3 flex items-center justify-between text-sm text-body">
          <span>{formatPrice(state.minPrice)}</span>
          <span>{formatPrice(state.maxPrice)}</span>
        </div>
        <input
          type="range"
          min={facets.priceBounds[0]}
          max={facets.priceBounds[1]}
          value={state.maxPrice}
          onChange={(e) =>
            setState((s) => ({ ...s, maxPrice: Number(e.target.value) }))
          }
          className="w-full accent-brand"
          aria-label="Maximum price"
        />
      </Group>

      <Group title="Brand">
        {facets.brands.map((b) => (
          <Check
            key={b}
            label={b}
            checked={state.brands.includes(b)}
            onChange={() => toggle("brands", b)}
          />
        ))}
      </Group>

      {facets.colors.length > 0 && (
        <Group title="Colour">
          <div className="flex flex-wrap gap-2.5">
            {facets.colors.map((c) => {
              const active = state.colors.includes(c.name);
              return (
                <button
                  key={c.name}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => toggle("colors", c.name)}
                  className={cn(
                    "h-8 w-8 rounded-full border-2 transition-transform",
                    active ? "border-brand scale-110" : "border-line"
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </Group>
      )}

      {facets.sizes.length > 0 && (
        <Group title="Frame Size">
          <div className="flex flex-wrap gap-2">
            {facets.sizes.map((s) => {
              const active = state.sizes.includes(s);
              return (
                <button
                  key={s}
                  onClick={() => toggle("sizes", s)}
                  className={cn(
                    "grid h-9 min-w-9 place-items-center rounded border px-2 font-display text-sm font-semibold transition-colors",
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-line text-ink hover:border-brand"
                  )}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </Group>
      )}

      <Group title="Rating">
        {[4, 3, 2].map((r) => (
          <button
            key={r}
            onClick={() =>
              setState((s) => ({ ...s, rating: s.rating === r ? 0 : r }))
            }
            className={cn(
              "flex items-center gap-2 py-1.5 transition-colors",
              state.rating === r ? "text-ink" : "text-body hover:text-ink"
            )}
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < r ? "fill-[#FBBF24] text-[#FBBF24]" : "fill-[#d9d9d9] text-[#d9d9d9]"
                  )}
                  strokeWidth={0}
                />
              ))}
            </span>
            <span className="text-sm">&amp; Up</span>
          </button>
        ))}
      </Group>

      <Group title="Availability">
        <Check
          label="In Stock"
          checked={state.inStock}
          onChange={() => setState((s) => ({ ...s, inStock: !s.inStock }))}
        />
        <Check
          label="On Sale"
          checked={state.onSale}
          onChange={() => setState((s) => ({ ...s, onSale: !s.onSale }))}
        />
      </Group>
    </aside>
  );
}
