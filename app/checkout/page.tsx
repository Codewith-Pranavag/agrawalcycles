"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Truck, Zap, CreditCard, Wallet, Landmark, Banknote, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { cn, formatPrice } from "@/lib/utils";
import { computeTotals } from "@/lib/pricing";
import { PageBanner } from "@/components/ui/PageBanner";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/store/cart";
import { useCoupon } from "@/store/coupon";
import { useOrders } from "@/store/order";
import { useHydrated } from "@/hooks/useHydrated";
import { ShoppingBag } from "lucide-react";

const STEPS = ["Address", "Delivery", "Payment", "Review"] as const;
type Step = number;

const DELIVERY = [
  { id: "standard", icon: Truck, label: "Standard Delivery", sub: "2–3 business days", price: 0 },
  { id: "express", icon: Zap, label: "Express Delivery", sub: "Next business day", price: 25 },
];

const PAYMENTS = [
  { id: "card", icon: CreditCard, label: "Credit / Debit Card" },
  { id: "upi", icon: Smartphone, label: "UPI" },
  { id: "netbanking", icon: Landmark, label: "Net Banking" },
  { id: "wallet", icon: Wallet, label: "Wallet" },
  { id: "cod", icon: Banknote, label: "Cash on Delivery" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.items.reduce((n, l) => n + l.price * l.quantity, 0));
  const clearCart = useCart((s) => s.clear);
  const coupon = useCoupon((s) => s.coupon);
  const clearCoupon = useCoupon((s) => s.clear);
  const place = useOrders((s) => s.place);

  const [step, setStep] = useState<Step>(0);
  const [address, setAddress] = useState({
    name: "", email: "", phone: "", line1: "", city: "", state: "", zip: "",
  });
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("card");

  const deliveryFee = DELIVERY.find((d) => d.id === delivery)?.price ?? 0;
  const totals = computeTotals(subtotal, coupon);
  const grandTotal = totals.total + deliveryFee;

  if (hydrated && items.length === 0) {
    return (
      <main>
        <PageBanner title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />
        <div className="container-pw py-14">
          <EmptyState
            icon={<ShoppingBag className="h-9 w-9" />}
            title="Nothing to check out"
            message="Your cart is empty. Add some products before checking out."
            actionLabel="Go to Shop"
            actionHref="/shop"
          />
        </div>
      </main>
    );
  }

  const canProceed = () => {
    if (step === 0)
      return address.name && address.email && address.phone && address.line1 && address.city && address.zip;
    return true;
  };

  const placeOrder = () => {
    const id = "PW" + Math.floor(100000 + subtotal * 7).toString().slice(0, 6);
    place({
      id,
      date: new Date().toISOString(),
      items,
      totals: { ...totals, shipping: totals.shipping + deliveryFee, total: grandTotal },
      address,
      delivery,
      payment,
      status: "Processing",
    });
    clearCart();
    clearCoupon();
    toast.success("Order placed successfully!");
    router.push(`/order-success?id=${id}`);
  };

  return (
    <main>
      <PageBanner title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />

      <div className="container-pw py-14 lg:py-20">
        {/* stepper */}
        <div className="mb-10 flex items-center justify-center">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "grid h-11 w-11 place-items-center rounded-full border-2 font-display font-bold transition-colors",
                    i < step
                      ? "border-brand bg-brand text-white"
                      : i === step
                        ? "border-brand text-brand"
                        : "border-line text-muted"
                  )}
                >
                  {i < step ? <Check className="h-5 w-5" /> : i + 1}
                </div>
                <span className={cn("mt-2 text-xs font-medium", i <= step ? "text-ink" : "text-muted")}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("mx-2 h-0.5 w-10 sm:w-20", i < step ? "bg-brand" : "bg-line")} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">Shipping Address</h2>
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[
                        ["name", "Full Name"],
                        ["email", "Email Address"],
                        ["phone", "Phone Number"],
                        ["zip", "ZIP / Postal Code"],
                      ].map(([k, label]) => (
                        <label key={k} className="block">
                          <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
                          <input
                            className="field"
                            value={address[k as keyof typeof address]}
                            onChange={(e) => setAddress((a) => ({ ...a, [k]: e.target.value }))}
                          />
                        </label>
                      ))}
                      <label className="block sm:col-span-2">
                        <span className="mb-1.5 block text-sm font-medium text-ink">Street Address</span>
                        <input
                          className="field"
                          value={address.line1}
                          onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-ink">City</span>
                        <input
                          className="field"
                          value={address.city}
                          onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-ink">State</span>
                        <input
                          className="field"
                          value={address.state}
                          onChange={(e) => setAddress((a) => ({ ...a, state: e.target.value }))}
                        />
                      </label>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">Delivery Method</h2>
                    <div className="mt-6 space-y-4">
                      {DELIVERY.map((d) => (
                        <button
                          key={d.id}
                          onClick={() => setDelivery(d.id)}
                          className={cn(
                            "flex w-full items-center gap-4 rounded-md border-2 p-5 text-left transition-colors",
                            delivery === d.id ? "border-brand bg-brand/5" : "border-line hover:border-brand/40"
                          )}
                        >
                          <d.icon className="h-7 w-7 text-brand" />
                          <div className="flex-1">
                            <p className="font-display font-semibold text-ink">{d.label}</p>
                            <p className="text-sm text-muted">{d.sub}</p>
                          </div>
                          <span className="font-display font-bold text-ink">
                            {d.price === 0 ? "Free" : formatPrice(d.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">Payment Method</h2>
                    <div className="mt-6 space-y-3">
                      {PAYMENTS.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setPayment(p.id)}
                          className={cn(
                            "flex w-full items-center gap-4 rounded-md border-2 p-4 text-left transition-colors",
                            payment === p.id ? "border-brand bg-brand/5" : "border-line hover:border-brand/40"
                          )}
                        >
                          <p.icon className="h-6 w-6 text-brand" />
                          <span className="flex-1 font-medium text-ink">{p.label}</span>
                          <span
                            className={cn(
                              "grid h-5 w-5 place-items-center rounded-full border-2",
                              payment === p.id ? "border-brand" : "border-line"
                            )}
                          >
                            {payment === p.id && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
                          </span>
                        </button>
                      ))}
                    </div>
                    {payment === "card" && (
                      <div className="mt-6 grid grid-cols-1 gap-4 rounded-md bg-surface p-5 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                          <span className="mb-1.5 block text-sm font-medium text-ink">Card Number</span>
                          <input className="field" placeholder="1234 5678 9012 3456" inputMode="numeric" />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-sm font-medium text-ink">Expiry</span>
                          <input className="field" placeholder="MM / YY" />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-sm font-medium text-ink">CVV</span>
                          <input className="field" placeholder="123" inputMode="numeric" />
                        </label>
                        <p className="text-xs text-muted sm:col-span-2">
                          This is a demo — do not enter real card details.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">Review Your Order</h2>
                    <div className="mt-6 space-y-6">
                      <ReviewBlock title="Shipping To" onEdit={() => setStep(0)}>
                        {address.name}, {address.line1}, {address.city} {address.state} {address.zip}
                        <br />
                        {address.email} · {address.phone}
                      </ReviewBlock>
                      <ReviewBlock title="Delivery" onEdit={() => setStep(1)}>
                        {DELIVERY.find((d) => d.id === delivery)?.label}
                      </ReviewBlock>
                      <ReviewBlock title="Payment" onEdit={() => setStep(2)}>
                        {PAYMENTS.find((p) => p.id === payment)?.label}
                      </ReviewBlock>
                      <div className="divide-y divide-line border-y border-line">
                        {items.map((l) => (
                          <div key={l.id + (l.size ?? "") + (l.color ?? "")} className="flex items-center gap-4 py-4">
                            <div className="relative h-16 w-16 overflow-hidden rounded bg-surface">
                              <Image src={l.image} alt={l.name} fill sizes="64px" className="object-cover p-1" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-ink">{l.name}</p>
                              <p className="text-sm text-muted">Qty: {l.quantity}</p>
                            </div>
                            <span className="font-semibold text-ink">
                              {formatPrice(l.price * l.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className={cn(step === 0 && "invisible")}
              >
                Back
              </Button>
              {step < STEPS.length - 1 ? (
                <Button
                  onClick={() => {
                    if (canProceed()) setStep((s) => s + 1);
                    else toast.error("Please complete all required fields");
                  }}
                >
                  Continue
                </Button>
              ) : (
                <Button onClick={placeOrder}>Place Order</Button>
              )}
            </div>
          </div>

          {/* summary */}
          <div className="h-fit rounded-lg border border-line bg-white p-6">
            <h3 className="font-display text-xl font-bold text-ink">Summary</h3>
            <dl className="mt-5 space-y-3 text-body">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="text-ink">{formatPrice(totals.subtotal)}</dd></div>
              {totals.discount > 0 && (
                <div className="flex justify-between"><dt>Discount</dt><dd className="text-fresh">- {formatPrice(totals.discount)}</dd></div>
              )}
              <div className="flex justify-between"><dt>Shipping</dt><dd className="text-ink">{totals.shipping + deliveryFee === 0 ? "Free" : formatPrice(totals.shipping + deliveryFee)}</dd></div>
              <div className="flex justify-between"><dt>Tax</dt><dd className="text-ink">{formatPrice(totals.tax)}</dd></div>
              <div className="flex justify-between border-t border-line pt-3">
                <dt className="font-display text-lg font-bold text-ink">Total</dt>
                <dd className="font-display text-2xl font-bold text-brand">{formatPrice(grandTotal)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md bg-surface p-5">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-bold text-ink">{title}</h4>
        <button onClick={onEdit} className="text-sm font-medium text-brand hover:underline">
          Edit
        </button>
      </div>
      <p className="mt-2 text-sm text-body">{children}</p>
    </div>
  );
}
