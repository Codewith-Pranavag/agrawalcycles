"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthShell, AuthLink } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";

const schema = z
  .object({
    password: z.string().min(6, "At least 6 characters"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });
type FormValues = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_d: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Password reset — please sign in.");
    router.push("/login");
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Choose a new password for your account."
      footer={<AuthLink href="/login" label="Back to" cta="Sign in" />}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">New Password</span>
          <input {...register("password")} type="password" className="field" placeholder="••••••••" />
          {errors.password && <span className="mt-1 block text-sm text-brand">{errors.password.message}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Confirm Password</span>
          <input {...register("confirm")} type="password" className="field" placeholder="••••••••" />
          {errors.confirm && <span className="mt-1 block text-sm text-brand">{errors.confirm.message}</span>}
        </label>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Saving…" : "Reset Password"}
        </Button>
      </form>
    </AuthShell>
  );
}
