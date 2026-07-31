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
    name: z.string().min(2, "Enter your name"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "At least 6 characters"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });
type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (_d: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Account created — welcome to Agrawal Cycles!");
    router.push("/account");
  };

  return (
    <AuthShell
      title="Create Account"
      subtitle="Join Agrawal Cycles and enjoy faster checkout, order tracking and more."
      footer={<AuthLink href="/login" label="Already have an account?" cta="Sign in" />}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {([
          ["name", "Full Name", "text", "Your name"],
          ["email", "Email", "text", "you@example.com"],
          ["password", "Password", "password", "••••••••"],
          ["confirm", "Confirm Password", "password", "••••••••"],
        ] as const).map(([key, label, type, ph]) => (
          <label key={key} className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
            <input {...register(key)} type={type} className="field" placeholder={ph} />
            {errors[key] && (
              <span className="mt-1 block text-sm text-brand">
                {errors[key]?.message as string}
              </span>
            )}
          </label>
        ))}
        <label className="flex items-start gap-2 text-sm text-body">
          <input type="checkbox" required className="mt-1 accent-brand" />
          I agree to the Terms &amp; Conditions and Privacy Policy.
        </label>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Creating…" : "Create Account"}
        </Button>
      </form>
    </AuthShell>
  );
}
