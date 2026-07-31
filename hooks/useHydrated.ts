"use client";

import { useEffect, useState } from "react";

/** Returns true only after the first client render — use to gate
 *  persisted-store reads and avoid SSR hydration mismatches. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
