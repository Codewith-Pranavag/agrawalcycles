"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(6, "Enter a valid phone number"),
  date: z.string().min(1, "Choose a date"),
  option: z.string().min(1, "Select an option"),
  notes: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function BookingForm({
  optionLabel,
  options,
  cta = "Confirm Booking",
}: {
  optionLabel: string;
  options: string[];
  cta?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_d: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Booking confirmed! We'll be in touch to finalise the details.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name?.message}>
          <input {...register("name")} className="field" placeholder="Your name" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input {...register("phone")} className="field" placeholder="(+91) 00000-00000" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} className="field" placeholder="you@example.com" />
        </Field>
        <Field label="Preferred Date" error={errors.date?.message}>
          <input {...register("date")} type="date" className="field" />
        </Field>
      </div>
      <Field label={optionLabel} error={errors.option?.message}>
        <select {...register("option")} className="field" defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Notes (optional)">
        <textarea {...register("notes")} rows={4} className="field resize-none" placeholder="Anything we should know?" />
      </Field>
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Submitting…" : cta}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-brand">{error}</span>}
    </label>
  );
}
