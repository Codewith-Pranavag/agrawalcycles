import Image from "next/image";
import { Check, Trash2 } from "lucide-react";
import { StarRating } from "@/components/ui/StarRating";
import { CATALOG } from "@/lib/catalog";
import { getReviews } from "@/lib/reviews";
import { PageTitle, StatusPill } from "@/components/admin/widgets";

export default function AdminReviewsPage() {
  const reviews = CATALOG.slice(0, 6).flatMap((p) =>
    getReviews(p.id, 1).map((r) => ({ ...r, product: p.name, image: p.image }))
  );

  return (
    <div>
      <PageTitle title="Reviews" />
      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-lg border border-line bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded bg-surface">
                  <Image src={r.image} alt={r.product} fill sizes="44px" className="object-cover p-0.5" />
                </div>
                <div>
                  <p className="font-medium text-ink">{r.name}</p>
                  <p className="text-sm text-muted line-clamp-1">{r.product}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StarRating rating={r.rating} />
                <StatusPill status={r.verified ? "Active" : "Pending"} />
              </div>
            </div>
            <p className="mt-3 font-medium text-ink">{r.title}</p>
            <p className="mt-1 text-sm text-body">{r.body}</p>
            <div className="mt-4 flex gap-3 text-sm">
              <button className="flex items-center gap-1.5 font-medium text-fresh hover:underline">
                <Check className="h-4 w-4" /> Approve
              </button>
              <button className="flex items-center gap-1.5 font-medium text-muted hover:text-brand">
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
