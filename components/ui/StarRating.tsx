import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** 5-star rating with half-star support (gold fill over grey outlines). */
export function StarRating({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(5, rating)) * 20;
  return (
    <div
      className={cn("relative inline-flex", className)}
      aria-label={`Rated ${rating} out of 5`}
    >
      <div className="flex text-[#d9d9d9]">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-[15px] w-[15px]" fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <div
        className="absolute inset-0 flex overflow-hidden text-[#FBBF24]"
        style={{ width: `${pct}%` }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-[15px] w-[15px] shrink-0"
            fill="currentColor"
            strokeWidth={0}
          />
        ))}
      </div>
    </div>
  );
}
