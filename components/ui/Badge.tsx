import { cn } from "@/lib/utils";
import type { Badge as BadgeType } from "@/lib/types";

const toneMap: Record<BadgeType["type"], string> = {
  new: "bg-fresh",
  oos: "bg-amber-badge",
  pack: "bg-fresh",
  discount: "bg-brand",
};

export function ProductBadge({
  badge,
  className,
}: {
  badge: BadgeType;
  className?: string;
}) {
  const text =
    badge.type === "new"
      ? "New"
      : badge.type === "oos"
        ? "Out Of Stock"
        : badge.type === "pack"
          ? "Pack"
          : `-${badge.value}%`;
  return (
    <span
      className={cn(
        "rounded px-2.5 py-1 font-display text-[11px] font-bold uppercase leading-none tracking-wide text-white",
        toneMap[badge.type],
        className
      )}
    >
      {text}
    </span>
  );
}
