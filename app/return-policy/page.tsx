import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Return Policy" };

export default function ReturnPolicyPage() {
  return (
    <LegalPage
      title="Return Policy"
      updated="August 2025"
      intro="Not completely satisfied? We offer a simple, hassle-free 30-day return policy on most items."
      sections={[
        {
          heading: "Eligibility",
          body: [
            "Items may be returned within 30 days of delivery, provided they are unused, in their original condition and packaging. Custom builds and gift cards are non-returnable.",
          ],
        },
        {
          heading: "How To Return",
          body: [
            "Start a return from your account's order history or contact our support team. We'll provide a prepaid shipping label and instructions.",
          ],
        },
        {
          heading: "Return Shipping",
          body: [
            "Returns are free for faulty or incorrect items. For change-of-mind returns, a small shipping fee may be deducted from your refund.",
          ],
        },
      ]}
    />
  );
}
