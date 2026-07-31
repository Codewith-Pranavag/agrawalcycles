"use client";

import { usePathname } from "next/navigation";

/** Hides the storefront header/footer on admin routes so the admin
 *  dashboard renders in its own full-screen shell. */
export function ChromeGate({
  header,
  footer,
  extras,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  extras: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare = pathname?.startsWith("/admin");

  if (bare) return <>{children}</>;

  return (
    <>
      {header}
      {children}
      {footer}
      {extras}
    </>
  );
}
