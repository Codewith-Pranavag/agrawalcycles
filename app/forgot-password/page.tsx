"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthShell, AuthLink } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";

const schema = z.object({ email: z.string().email("Enter a valid email") });
type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_d: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Reset link sent — check your inbox.");
  };

  return (
    <AuthShell
      title="Forgot Password"
      subtitle="Enter your email and we'll send you a link to reset your password."
      footer={<AuthLink href="/login" label="Remembered it?" cta="Back to sign in" />}
    >
      {isSubmitSuccessful ? (
        <div className="rounded-md border border-fresh/40 bg-fresh/10 p-5 text-sm text-body">
          If an account exists for that email, a reset link is on its way. Please
          check your inbox and spam folder.
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
            <input {...register("email")} className="field" placeholder="you@example.com" />
            {errors.email && <span className="mt-1 block text-sm text-brand">{errors.email.message}</span>}
          </label>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Sending…" : "Send Reset Link"}
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
