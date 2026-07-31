import { XCircle, RefreshCw, Headset } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Payment Failed" };

export default function OrderFailurePage() {
  return (
    <main className="container-pw py-24 text-center">
      <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand/10 text-brand">
        <XCircle className="h-14 w-14" strokeWidth={1.5} />
      </div>
      <h1 className="mt-8 font-display text-4xl font-extrabold text-ink">
        Payment Unsuccessful
      </h1>
      <p className="mx-auto mt-3 max-w-md text-lg text-body">
        Something went wrong while processing your payment. Don&apos;t worry — you
        have not been charged. Please try again.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href="/checkout">
          <RefreshCw className="h-4 w-4" /> Try Again
        </Button>
        <Button href="/contact" variant="outline">
          <Headset className="h-4 w-4" /> Contact Support
        </Button>
      </div>
    </main>
  );
}
