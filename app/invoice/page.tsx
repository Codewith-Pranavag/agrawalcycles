import { Suspense } from "react";
import { InvoiceView } from "@/components/order/InvoiceView";

export const metadata = { title: "Invoice" };

export default function InvoicePage() {
  return (
    <main>
      <Suspense fallback={<div className="container-pw py-32 text-center text-muted">Loading…</div>}>
        <InvoiceView />
      </Suspense>
    </main>
  );
}
