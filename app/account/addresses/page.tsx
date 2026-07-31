import { MapPin, Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ADDRESSES = [
  { label: "Home", name: "Rahul Kaushik", line: "12 Krishna Nagar", city: "Mathura, UP 281001", phone: "+91 90000 00000", default: true },
  { label: "Office", name: "Rahul Kaushik", line: "45 Civil Lines", city: "Mathura, UP 281004", phone: "+91 90000 00001", default: false },
];

export const metadata = { title: "My Addresses" };

export default function AddressesPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">My Addresses</h1>
        <Button size="sm">
          <Plus className="h-4 w-4" /> Add New
        </Button>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {ADDRESSES.map((a) => (
          <div key={a.label} className="rounded-lg border border-line p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display font-bold text-ink">
                <MapPin className="h-4 w-4 text-brand" /> {a.label}
              </span>
              {a.default && (
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                  Default
                </span>
              )}
            </div>
            <div className="mt-3 space-y-0.5 text-sm text-body">
              <p className="font-medium text-ink">{a.name}</p>
              <p>{a.line}</p>
              <p>{a.city}</p>
              <p>{a.phone}</p>
            </div>
            <div className="mt-4 flex gap-3 text-sm">
              <button className="flex items-center gap-1 font-medium text-brand hover:underline">
                <Pencil className="h-4 w-4" /> Edit
              </button>
              <button className="flex items-center gap-1 font-medium text-muted hover:text-brand">
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
