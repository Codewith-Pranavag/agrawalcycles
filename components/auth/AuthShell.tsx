import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="grid min-h-[calc(100vh-120px)] grid-cols-1 lg:grid-cols-2">
      {/* form side */}
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Logo className="mb-8" />
          <h1 className="font-display text-3xl font-extrabold text-ink">{title}</h1>
          <p className="mt-2 text-body">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-body">{footer}</div>}
        </div>
      </div>

      {/* image side */}
      <div className="relative hidden lg:block">
        <Image
          src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80"
          alt="Cyclist"
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-white/80">
            Agrawal Cycles
          </p>
          <h2 className="mt-3 max-w-md font-display text-4xl font-extrabold leading-tight">
            Your Journey Starts Here
          </h2>
          <p className="mt-3 max-w-sm text-white/80">
            Join thousands of riders who trust Agrawal Cycles for premium bikes, parts and
            expert service.
          </p>
        </div>
      </div>
    </main>
  );
}

export function AuthLink({ href, label, cta }: { href: string; label: string; cta: string }) {
  return (
    <span>
      {label}{" "}
      <Link href={href} className="font-semibold text-brand hover:underline">
        {cta}
      </Link>
    </span>
  );
}
