import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { BookingForm } from "@/components/services/BookingForm";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Book A Test Ride",
  description: "Try your dream bike before you buy it.",
};

export default function TestRidePage() {
  const bikes = getAllProducts()
    .filter((p) => ["mountain-bikes", "road-bikes", "electric-bikes"].includes(p.categorySlug))
    .map((p) => p.name);

  return (
    <main>
      <PageBanner
        title="Book A Test Ride"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Test Ride" }]}
        image="https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=1920&q=80"
      />
      <section className="section">
        <div className="container-pw mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-extrabold text-ink">
            Feel The Difference
          </h2>
          <p className="mt-3 text-body">
            Nothing beats riding a bike before you buy it. Choose your bike and a
            showroom, and we&apos;ll have it ready for you.
          </p>
          <div className="mt-10 rounded-lg border border-line p-8 text-left">
            <BookingForm
              optionLabel="Choose A Bike"
              options={bikes}
              cta="Book Test Ride"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
