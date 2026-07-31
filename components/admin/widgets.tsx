import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-white">{title}</h1>
      {action}
    </div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  delta,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: number;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <div className="rounded-lg border border-line bg-white p-5 dark:border-white/10 dark:bg-[#161c22]">
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand">
          <Icon className="h-5 w-5" />
        </span>
        {delta !== undefined && (
          <span
            className={cn(
              "flex items-center gap-1 text-sm font-medium",
              up ? "text-fresh" : "text-brand"
            )}
          >
            {up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <p className="mt-4 font-display text-3xl font-bold text-ink dark:text-white">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

export function BarChart({
  data,
  className,
}: {
  data: { label: string; value: number }[];
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex h-56 items-end gap-3", className)}>
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t bg-brand/80 transition-all hover:bg-brand"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={String(d.value)}
            />
          </div>
          <span className="text-xs text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Card({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-6 dark:border-white/10 dark:bg-[#161c22]">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-ink dark:text-white">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "Delivered" || status === "Active" || status === "In Stock"
      ? "bg-fresh/15 text-[#3d8b37]"
      : status === "Processing" || status === "Pending"
        ? "bg-amber-badge/15 text-amber-badge"
        : status === "Cancelled" || status === "Out of Stock"
          ? "bg-brand/10 text-brand"
          : "bg-surface text-body";
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-medium", tone)}>
      {status}
    </span>
  );
}

export function Table({
  head,
  children,
}: {
  head: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white dark:border-white/10 dark:bg-[#161c22]">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-line bg-surface text-muted dark:border-white/10 dark:bg-white/5">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-5 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line dark:divide-white/10">{children}</tbody>
      </table>
    </div>
  );
}
