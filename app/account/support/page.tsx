"use client";

import { toast } from "sonner";
import { LifeBuoy, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const TICKETS = [
  { id: "TK-2041", subject: "Delivery delay on order #PW100501", status: "Open", date: "Aug 22, 2025" },
  { id: "TK-2032", subject: "Question about warranty claim", status: "Resolved", date: "Aug 10, 2025" },
  { id: "TK-2018", subject: "Wrong size delivered", status: "Resolved", date: "Jul 28, 2025" },
];

export default function SupportPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Support Tickets</h1>
        <Button size="sm" onClick={() => toast.success("New ticket form opened")}>
          <Plus className="h-4 w-4" /> New Ticket
        </Button>
      </div>
      <ul className="mt-6 divide-y divide-line rounded-lg border border-line">
        {TICKETS.map((t) => (
          <li key={t.id} className="flex items-center gap-4 p-4">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-surface text-brand">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-ink">{t.subject}</p>
              <p className="text-sm text-muted">{t.id} · {t.date}</p>
            </div>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                t.status === "Open"
                  ? "bg-brand/10 text-brand"
                  : "bg-fresh/15 text-[#3d8b37]"
              )}
            >
              {t.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
