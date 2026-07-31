import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Refund Policy" };

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      updated="August 2025"
      intro="Here's how and when we process refunds once your return has been received and approved."
      sections={[
        {
          heading: "Processing Time",
          body: [
            "Once we receive and inspect your returned item, we'll notify you of the approval status. Approved refunds are processed within 5–7 business days.",
          ],
        },
        {
          heading: "Refund Method",
          body: [
            "Refunds are issued to your original payment method. Depending on your bank, it may take a few additional days for the funds to appear.",
          ],
        },
        {
          heading: "Partial Refunds",
          body: [
            "Partial refunds may apply to items returned outside the return window or not in their original condition.",
          ],
        },
      ]}
    />
  );
}
