import { Wallet, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const TX = [
  { type: "credit", label: "Refund — Order #PW100482", amount: 120, date: "Aug 20, 2025" },
  { type: "debit", label: "Order Payment — #PW100501", amount: 65, date: "Aug 14, 2025" },
  { type: "credit", label: "Wallet Top-up", amount: 100, date: "Aug 1, 2025" },
];

export const metadata = { title: "Wallet" };

export default function WalletPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Wallet</h1>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-ink p-8 text-white">
        <div>
          <p className="flex items-center gap-2 text-sm text-white/70">
            <Wallet className="h-4 w-4" /> Available Balance
          </p>
          <p className="mt-2 font-display text-4xl font-extrabold">{formatPrice(120)}</p>
        </div>
        <Button>Add Money</Button>
      </div>

      <h2 className="mt-10 font-display text-lg font-bold text-ink">Transactions</h2>
      <ul className="mt-4 divide-y divide-line rounded-lg border border-line">
        {TX.map((t, i) => (
          <li key={i} className="flex items-center gap-4 p-4">
            <div
              className={`grid h-10 w-10 place-items-center rounded-full ${
                t.type === "credit" ? "bg-fresh/15 text-fresh" : "bg-brand/10 text-brand"
              }`}
            >
              {t.type === "credit" ? (
                <ArrowDownLeft className="h-5 w-5" />
              ) : (
                <ArrowUpRight className="h-5 w-5" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium text-ink">{t.label}</p>
              <p className="text-sm text-muted">{t.date}</p>
            </div>
            <span
              className={`font-display font-bold ${
                t.type === "credit" ? "text-fresh" : "text-ink"
              }`}
            >
              {t.type === "credit" ? "+" : "-"}
              {formatPrice(t.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
