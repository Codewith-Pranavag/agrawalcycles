import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircleQuestion } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to the most common questions about Agrawal Cycles.",
};

export default function FaqPage() {
  return (
    <main>
      <PageBanner
        title="Frequently Asked Questions"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <div className="container-pw py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          {FAQ_CATEGORIES.map((cat) => (
            <div key={cat} className="mb-12 last:mb-0">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">{cat}</h2>
              <Accordion
                items={FAQS.filter((f) => f.category === cat).map((f) => ({
                  question: f.question,
                  answer: f.answer,
                }))}
              />
            </div>
          ))}

          <div className="mt-8 rounded-lg bg-surface p-10 text-center">
            <MessageCircleQuestion className="mx-auto h-10 w-10 text-brand" />
            <h3 className="mt-4 font-display text-2xl font-bold text-ink">
              Still have questions?
            </h3>
            <p className="mt-2 text-body">
              Our friendly team is always happy to help. Get in touch and we&apos;ll
              respond as soon as we can.
            </p>
            <Button href="/contact" className="mt-6">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
