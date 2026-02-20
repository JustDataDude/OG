"use client";

import { useState, useEffect, type ReactNode } from "react";

/**
 * Renders children only after mount. Use to avoid hydration mismatch when
 * the full tree is only meaningful on the client (e.g. with dynamic components).
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <>{children}</>;
}
