import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Warranty" };

export default function WarrantyPage() {
  return (
    <LegalPage
      title="Warranty"
      updated="August 2025"
      intro="Every Agrawal Cycles product is backed by a comprehensive warranty for your peace of mind."
      sections={[
        {
          heading: "Coverage",
          body: [
            "All bikes include a 2-year warranty against manufacturing defects in materials and workmanship. Select frames carry extended or lifetime coverage.",
          ],
        },
        {
          heading: "What's Not Covered",
          body: [
            "Normal wear and tear, damage from misuse, accidents or unauthorised modifications, and consumable parts such as tyres, brake pads and cables are not covered.",
          ],
        },
        {
          heading: "Making A Claim",
          body: [
            "To make a warranty claim, contact our support team with your order number and a description of the issue. We'll guide you through the next steps.",
          ],
        },
      ]}
    />
  );
}
