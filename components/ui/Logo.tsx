import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Agrawal Cycles home"
      className={cn("inline-flex select-none items-center", className)}
    >
      <span className="rounded-md bg-brand px-2.5 py-1 font-display text-[26px] font-extrabold leading-none tracking-tight text-white">
        Agrawal
      </span>
      <span className="ml-1.5 font-display text-[26px] font-extrabold leading-none tracking-tight text-ink">
        Cycles
      </span>
    </Link>
  );
}
