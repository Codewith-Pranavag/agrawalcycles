"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  title: z.string().min(3, "Add a short title"),
  body: z.string().min(10, "Review must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

export function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Thank you! Your review has been submitted.");
    reset();
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl">
      <h4 className="font-display text-xl font-bold text-ink">Write a Review</h4>

      <div className="mt-4 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setRating(i + 1)}
            onMouseEnter={() => setHover(i + 1)}
            onMouseLeave={() => setHover(0)}
            aria-label={`Rate ${i + 1} stars`}
          >
            <Star
              className={cn(
                "h-6 w-6 transition-colors",
                (hover || rating) > i
                  ? "fill-[#FBBF24] text-[#FBBF24]"
                  : "fill-[#e0e0e0] text-[#e0e0e0]"
              )}
              strokeWidth={0}
            />
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className="field" placeholder="Your name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} className="field" placeholder="you@example.com" />
        </Field>
      </div>
      <div className="mt-4">
        <Field label="Title" error={errors.title?.message}>
          <input {...register("title")} className="field" placeholder="Summarise your review" />
        </Field>
      </div>
      <div className="mt-4">
        <Field label="Review" error={errors.body?.message}>
          <textarea
            {...register("body")}
            rows={4}
            className="field resize-none"
            placeholder="Tell us what you think…"
          />
        </Field>
      </div>

      <Button type="submit" disabled={isSubmitting} className="mt-6">
        {isSubmitting ? "Submitting…" : "Submit Review"}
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
