"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/ui/Logo";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password"),
  remember: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

const DEMO = [
  { role: "Super Admin", email: "admin@agrawalcycles.com", password: "admin123" },
  { role: "Manager", email: "manager@agrawalcycles.com", password: "manager123" },
  { role: "Viewer", email: "viewer@agrawalcycles.com", password: "viewer123" },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "admin@agrawalcycles.com", password: "admin123", remember: true },
  });

  const onSubmit = async (data: FormValues) => {
    const res = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const { message } = await res.json().catch(() => ({ message: "Login failed" }));
      toast.error(message ?? "Login failed");
      return;
    }
    toast.success("Welcome back!");
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="grid min-h-screen place-items-center bg-surface px-4 dark:bg-[#0f1418]">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-line bg-white p-8 shadow-card dark:border-white/10 dark:bg-[#161c22]">
          <div className="flex flex-col items-center text-center">
            <Logo />
            <div className="mt-6 grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-brand">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-ink dark:text-white">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-muted">Access the Agrawal Cycles control panel</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink dark:text-white/90">Email</span>
              <input
                {...register("email")}
                className="w-full rounded-md border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#0f1418] dark:text-white"
                placeholder="admin@agrawalcycles.com"
              />
              {errors.email && <span className="mt-1 block text-sm text-brand">{errors.email.message}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink dark:text-white/90">Password</span>
              <div className="relative">
                <input
                  {...register("password")}
                  type={show ? "text" : "password"}
                  className="w-full rounded-md border border-line bg-white px-4 py-3 pr-12 text-ink outline-none focus:border-brand dark:border-white/10 dark:bg-[#0f1418] dark:text-white"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                  aria-label="Toggle password"
                >
                  {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <span className="mt-1 block text-sm text-brand">{errors.password.message}</span>}
            </label>
            <label className="flex items-center gap-2 text-sm text-body dark:text-white/70">
              <input type="checkbox" {...register("remember")} className="accent-brand" /> Remember me
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3 font-display font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 rounded-md bg-surface p-4 text-sm dark:bg-[#0f1418]">
            <p className="mb-2 font-medium text-ink dark:text-white/90">Demo accounts (click to fill):</p>
            <div className="space-y-1.5">
              {DEMO.map((d) => (
                <button
                  key={d.email}
                  onClick={() => {
                    setValue("email", d.email);
                    setValue("password", d.password);
                  }}
                  className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-muted transition-colors hover:bg-white hover:text-brand dark:hover:bg-white/5"
                >
                  <span>{d.role}</span>
                  <span className="font-mono text-xs">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
