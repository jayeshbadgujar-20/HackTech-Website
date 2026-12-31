"use client";

import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Renders content immediately at full opacity with zero IntersectionObserver delay
 * so switching navbar pages feels instant like a live production site.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
