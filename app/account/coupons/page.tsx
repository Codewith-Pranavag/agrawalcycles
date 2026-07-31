"use client";

import { Ticket, Copy } from "lucide-react";
import { toast } from "sonner";
import { COUPONS } from "@/lib/pricing";

export default function CouponsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Coupons</h1>
      <p className="mt-1 text-body">Apply these at checkout to save on your order.</p>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {COUPONS.map((c) => (
          <div
            key={c.code}
            className="relative overflow-hidden rounded-lg border-2 border-dashed border-brand/40 bg-brand/5 p-5"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white">
                <Ticket className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-ink">{c.code}</p>
                <p className="text-sm text-body">{c.description}</p>
              </div>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(c.code);
                toast.success(`Copied "${c.code}"`);
              }}
              className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
            >
              <Copy className="h-4 w-4" /> Copy Code
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
