import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CARDS = [
  { brand: "Visa", last4: "4242", exp: "08/27", gradient: "from-[#1a1f71] to-[#2b3a9e]" },
  { brand: "Mastercard", last4: "8888", exp: "11/26", gradient: "from-[#eb001b] to-[#f79e1b]" },
];

export const metadata = { title: "Saved Cards" };

export default function SavedCardsPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Saved Cards</h1>
        <Button size="sm">
          <Plus className="h-4 w-4" /> Add Card
        </Button>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {CARDS.map((c) => (
          <div key={c.last4} className="space-y-3">
            <div className={`relative aspect-[1.6/1] rounded-xl bg-gradient-to-br ${c.gradient} p-6 text-white`}>
              <p className="font-display text-lg font-bold">{c.brand}</p>
              <p className="mt-8 font-display text-xl tracking-[0.2em]">
                •••• •••• •••• {c.last4}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm text-white/80">
                <span>Rahul Kaushik</span>
                <span>Exp {c.exp}</span>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
              <Trash2 className="h-4 w-4" /> Remove card
            </button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        This is a demo — no real card details are stored.
      </p>
    </div>
  );
}
