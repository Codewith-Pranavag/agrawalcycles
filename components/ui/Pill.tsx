import { cn } from "@/lib/utils";

/** Tiny raised badge used next to nav labels (SALE / HOT). */
export function Pill({
  text,
  tone,
}: {
  text: string;
  tone: "sale" | "hot";
}) {
  return (
    <sup
      className={cn(
        "ml-1 -translate-y-1 rounded px-1.5 py-0.5 font-display text-[9px] font-bold uppercase leading-none tracking-wide text-white",
        tone === "sale" ? "bg-sale" : "bg-hot"
      )}
    >
      {text}
    </sup>
  );
}
