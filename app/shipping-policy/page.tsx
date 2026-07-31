import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      updated="August 2025"
      intro="Everything you need to know about how and when your order will reach you."
      sections={[
        {
          heading: "Delivery Times",
          body: [
            "Standard delivery takes 2–3 business days. Express delivery arrives the next business day when ordered before 2pm.",
          ],
        },
        {
          heading: "Shipping Costs",
          body: [
            "We offer free standard shipping on all orders over $99. Orders below this are charged a flat $15. Express delivery is $25.",
          ],
        },
        {
          heading: "Order Tracking",
          body: [
            "Once dispatched, you'll receive a tracking number by email. You can also track your order any time from the Track Order page.",
          ],
        },
      ]}
    />
  );
}
