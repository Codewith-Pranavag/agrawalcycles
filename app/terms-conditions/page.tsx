import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="August 2025"
      intro="Please read these terms carefully before using our website or placing an order. By using Agrawal Cycles, you agree to these terms."
      sections={[
        {
          heading: "Use of Our Website",
          body: [
            "You agree to use our website lawfully and not to misuse it in any way that could damage, disable or impair the service or interfere with other users.",
          ],
        },
        {
          heading: "Orders & Pricing",
          body: [
            "All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order. Prices are shown in USD and may change without notice.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            "All content on this site — including logos, text, images and design — is the property of Agrawal Cycles and protected by intellectual property laws.",
          ],
        },
        {
          heading: "Limitation of Liability",
          body: [
            "To the fullest extent permitted by law, Agrawal Cycles shall not be liable for any indirect or consequential loss arising from the use of our products or website.",
          ],
        },
      ]}
    />
  );
}
