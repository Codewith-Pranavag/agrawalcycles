import { LegalPage } from "@/components/legal/LegalPage";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="August 2025"
      intro="Your privacy matters to us. This policy explains what information we collect, how we use it, and the choices you have."
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "We collect information you provide directly, such as your name, email address, shipping address and payment details when you create an account or place an order.",
            "We also automatically collect certain data about your device and how you interact with our site, including your IP address, browser type and pages visited.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "We use your information to process orders, provide customer support, personalise your experience, and — with your consent — send you marketing communications.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use cookies and similar technologies to remember your preferences, keep you signed in, and understand how our site is used. You can control cookies through your browser settings.",
          ],
        },
        {
          heading: "Your Rights",
          body: [
            "You have the right to access, correct or delete your personal data, and to opt out of marketing at any time. To exercise these rights, contact us at demo@example.com.",
          ],
        },
      ]}
    />
  );
}
