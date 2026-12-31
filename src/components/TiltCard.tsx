"use client";

import { useRef, type ReactNode, type CSSProperties } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  maxTilt?: number;
}

/**
 * Razor-sharp interactive card wrapper with cursor-following radial spotlight glow
 * and a gentle, symmetrical hover lift (zero jump, zero sub-pixel text blur).
 */
export function TiltCard({
  children,
  className = "",
  accentColor = "var(--accent)",
}: TiltCardProps) {
  const spotRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const spot = spotRef.current;
    if (!spot || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    spot.style.background = `radial-gradient(360px circle at ${x}px ${y}px, color-mix(in srgb, ${accentColor} 8%, transparent), transparent 68%)`;
  };

  const style = {
    "--card-accent": accentColor,
    transition: "transform 1.85s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  } as CSSProperties;

  return (
    <div
      style={style}
      onPointerMove={handlePointerMove}
      className={`tilt-wrapper relative h-full hover:-translate-y-1 ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="card-spotlight rounded-2xl"
      />
      {children}
    </div>
  );
}
