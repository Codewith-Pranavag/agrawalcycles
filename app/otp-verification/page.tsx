"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";

export default function OtpVerificationPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const verify = () => {
    if (otp.join("").length < 6) {
      toast.error("Please enter the full 6-digit code");
      return;
    }
    toast.success("Verified successfully!");
    router.push("/account");
  };

  return (
    <AuthShell
      title="Verify Your Account"
      subtitle="We've sent a 6-digit verification code to your email. Enter it below."
    >
      <div className="flex justify-between gap-2 sm:gap-3">
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKey(i, e)}
            inputMode="numeric"
            maxLength={1}
            className="h-14 w-full rounded-md border border-line text-center font-display text-2xl font-bold text-ink outline-none focus:border-brand"
          />
        ))}
      </div>
      <Button onClick={verify} className="mt-6 w-full">
        Verify
      </Button>
      <p className="mt-4 text-center text-sm text-body">
        Didn&apos;t receive a code?{" "}
        <button onClick={() => toast.success("Code resent")} className="font-semibold text-brand hover:underline">
          Resend
        </button>
      </p>
    </AuthShell>
  );
}
