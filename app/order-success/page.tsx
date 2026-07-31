import { Suspense } from "react";
import { OrderSuccessView } from "@/components/order/OrderSuccessView";

export const metadata = { title: "Order Confirmed" };

export default function OrderSuccessPage() {
  return (
    <main>
      <Suspense fallback={<div className="container-pw py-32 text-center text-muted">Loading…</div>}>
        <OrderSuccessView />
      </Suspense>
    </main>
  );
}
