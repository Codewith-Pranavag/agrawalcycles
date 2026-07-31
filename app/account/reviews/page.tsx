import Image from "next/image";
import { StarRating } from "@/components/ui/StarRating";
import { CATALOG } from "@/lib/catalog";

const MY_REVIEWS = [
  { productId: 1, rating: 5, title: "Absolutely love it", body: "Best purchase I've made this year — rides like a dream.", date: "Aug 18, 2025" },
  { productId: 4, rating: 4, title: "Great helmet", body: "Comfortable and well ventilated. Sizing runs slightly large.", date: "Aug 5, 2025" },
];

export const metadata = { title: "My Reviews" };

export default function MyReviewsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">My Reviews</h1>
      <div className="mt-6 space-y-5">
        {MY_REVIEWS.map((r, i) => {
          const product = CATALOG.find((p) => p.id === r.productId)!;
          return (
            <div key={i} className="flex gap-4 rounded-lg border border-line p-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-surface">
                <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover p-1" />
              </div>
              <div>
                <p className="font-display font-semibold text-ink">{product.name}</p>
                <div className="mt-1">
                  <StarRating rating={r.rating} />
                </div>
                <p className="mt-2 font-medium text-ink">{r.title}</p>
                <p className="text-sm text-body">{r.body}</p>
                <p className="mt-1 text-xs text-muted">{r.date}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
