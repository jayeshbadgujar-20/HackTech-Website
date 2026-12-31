"use client";

import type { ReactNode } from "react";

/**
 * Lightweight route content wrapper — avoids full DOM unmount/remount lag
 * on page navigation while keeping page transitions snappy and instant.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="w-full">{children}</div>;
}
