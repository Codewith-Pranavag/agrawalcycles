import { TrendingUp, Eye, ShoppingCart, Percent } from "lucide-react";
import { PageTitle, StatCard, Card, BarChart } from "@/components/admin/widgets";

const TRAFFIC = [
  { label: "Mon", value: 320 },
  { label: "Tue", value: 410 },
  { label: "Wed", value: 380 },
  { label: "Thu", value: 520 },
  { label: "Fri", value: 610 },
  { label: "Sat", value: 720 },
  { label: "Sun", value: 540 },
];

const SOURCES = [
  { name: "Organic Search", pct: 44 },
  { name: "Direct", pct: 27 },
  { name: "Social", pct: 18 },
  { name: "Referral", pct: 11 },
];

export default function AdminAnalyticsPage() {
  return (
    <div>
      <PageTitle title="Analytics" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Eye} label="Page Views" value="284k" delta={9.4} />
        <StatCard icon={ShoppingCart} label="Conversion Rate" value="3.8%" delta={0.6} />
        <StatCard icon={TrendingUp} label="Avg. Order Value" value="$412" delta={4.1} />
        <StatCard icon={Percent} label="Cart Abandonment" value="21%" delta={-3.2} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Weekly Traffic">
            <BarChart data={TRAFFIC} />
          </Card>
        </div>
        <Card title="Traffic Sources">
          <ul className="space-y-4">
            {SOURCES.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{s.name}</span>
                  <span className="text-muted">{s.pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${s.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
