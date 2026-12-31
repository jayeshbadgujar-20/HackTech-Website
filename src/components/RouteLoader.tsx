"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Instant top navigation progress bar (YouTube / GitHub / Linear style).
 * Fires in 0ms on any internal link click so the user always gets immediate
 * visual feedback while Next.js loads or compiles the next route.
 */
export function RouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Finish loading bar as soon as the route pathname changes
  useEffect(() => {
    if (!loading) return;
    setProgress(100);
    const doneTimer = window.setTimeout(() => {
      setLoading(false);
      setProgress(0);
    }, 220);
    return () => window.clearTimeout(doneTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Listen globally for clicks on internal links for 0ms instant feedback
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http")
      ) {
        return;
      }

      // Normalize trailing slashes before comparing to current route
      const normalize = (p: string) => {
        const clean = p.split("#")[0].split("?")[0] || "/";
        return clean.length > 1 && clean.endsWith("/")
          ? clean.slice(0, -1)
          : clean;
      };

      const targetPath = normalize(href);
      const currentPath = normalize(window.location.pathname);
      if (targetPath === currentPath) return;

      setLoading(true);
      setProgress(28);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  // Trickle bar gently forward while route is still loading
  useEffect(() => {
    if (!loading || progress >= 90) return;
    const trickle = window.setTimeout(() => {
      setProgress((prev) => Math.min(prev + (90 - prev) * 0.22, 88));
    }, 180);
    return () => window.clearTimeout(trickle);
  }, [loading, progress]);

  if (!loading && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[120] h-[3px] pointer-events-none"
    >
      <div
        className="h-full transition-all ease-out"
        style={{
          width: `${progress}%`,
          transitionDuration: progress === 100 ? "180ms" : "240ms",
          background:
            "linear-gradient(90deg, #5CD6E0 0%, #82E3EB 60%, #F2B84B 100%)",
          boxShadow: "0 0 12px rgba(92, 214, 224, 0.75)",
          opacity: progress === 100 ? 0 : 1,
        }}
      />
    </div>
  );
}
