import type { FaqItem } from "./types";

export const FAQS: FaqItem[] = [
  {
    category: "Orders & Shipping",
    question: "How long will my order take to arrive?",
    answer:
      "Orders are typically dispatched within 24 hours. Standard delivery takes 2–3 business days, while express delivery arrives the next business day.",
  },
  {
    category: "Orders & Shipping",
    question: "Do you offer free shipping?",
    answer:
      "Yes! We offer free standard shipping on all orders over $99. Orders below that are charged a flat $15 shipping fee.",
  },
  {
    category: "Orders & Shipping",
    question: "Can I track my order?",
    answer:
      "Absolutely. Once your order ships you'll receive a tracking link by email, and you can also track it anytime from the Track Order page.",
  },
  {
    category: "Returns & Refunds",
    question: "What is your return policy?",
    answer:
      "You can return any unused item in its original condition within 30 days of delivery for a full refund. Some exclusions apply to custom builds.",
  },
  {
    category: "Returns & Refunds",
    question: "How long do refunds take?",
    answer:
      "Once we receive your returned item, refunds are processed within 5–7 business days back to your original payment method.",
  },
  {
    category: "Products & Warranty",
    question: "Are your bikes covered by a warranty?",
    answer:
      "Yes. All bikes come with a 2-year manufacturer warranty covering defects in materials and workmanship. Frames may carry extended coverage.",
  },
  {
    category: "Products & Warranty",
    question: "Do you assemble bikes before shipping?",
    answer:
      "Bikes are shipped 90% assembled. Final assembly is straightforward, or you can book a professional build at any of our showrooms.",
  },
  {
    category: "Payments",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, UPI, net banking, digital wallets and cash on delivery. EMI options are available at checkout.",
  },
  {
    category: "Payments",
    question: "Is it safe to pay on your website?",
    answer:
      "Yes. All transactions are encrypted and processed through secure, PCI-compliant payment gateways. We never store your full card details.",
  },
  {
    category: "Services",
    question: "Can I book a test ride?",
    answer:
      "Of course! Head to the Book a Test Ride page, choose your preferred bike and showroom, and pick a time that suits you.",
  },
];

export const FAQ_CATEGORIES = [...new Set(FAQS.map((f) => f.category))];
