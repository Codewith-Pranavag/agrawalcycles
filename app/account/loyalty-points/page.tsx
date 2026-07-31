import { Gift, Star, Award, Crown } from "lucide-react";

const TIERS = [
  { icon: Star, name: "Bronze", points: "0", perks: "Earn 1 point per $1" },
  { icon: Award, name: "Silver", points: "1,000", perks: "Free shipping + 1.5x points" },
  { icon: Crown, name: "Gold", points: "5,000", perks: "Priority service + 2x points" },
];

export const metadata = { title: "Loyalty Points" };

export default function LoyaltyPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Loyalty Points</h1>
      <div className="mt-6 rounded-lg bg-gradient-to-br from-brand to-brand-dark p-8 text-white">
        <p className="flex items-center gap-2 text-sm text-white/80">
          <Gift className="h-4 w-4" /> Your Balance
        </p>
        <p className="mt-2 font-display text-5xl font-extrabold">1,250</p>
        <p className="mt-1 text-white/80">points · Silver Member</p>
        <div className="mt-5">
          <div className="flex justify-between text-sm text-white/80">
            <span>Silver</span>
            <span>3,750 pts to Gold</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-1/4 rounded-full bg-white" />
          </div>
        </div>
      </div>

      <h2 className="mt-10 font-display text-lg font-bold text-ink">Membership Tiers</h2>
      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {TIERS.map((t) => (
          <div key={t.name} className="rounded-lg border border-line p-6 text-center">
            <t.icon className="mx-auto h-9 w-9 text-brand" strokeWidth={1.5} />
            <p className="mt-3 font-display text-lg font-bold text-ink">{t.name}</p>
            <p className="text-sm text-muted">{t.points}+ points</p>
            <p className="mt-2 text-sm text-body">{t.perks}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
