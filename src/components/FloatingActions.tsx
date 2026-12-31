"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsAppUrl, siteConfig } from "@/data/config";
import { MagneticButton } from "./MagneticButton";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col gap-3 pointer-events-none"
      aria-label="Quick contact actions"
    >
      <div
        className={`transition-all duration-300 ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <MagneticButton strength={0.22}>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="glass-pill inline-flex items-center justify-center w-11 h-11 rounded-full text-fg hover:border-accent hover:text-accent cursor-pointer shadow-[var(--shadow-soft)]"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </MagneticButton>
      </div>

      <MagneticButton strength={0.22} className="pointer-events-auto">
        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call HachTech"
          title="Call HachTech"
          className="glass-pill inline-flex items-center justify-center w-12 h-12 rounded-full text-fg hover:border-accent hover:text-accent transition-all duration-300 shadow-[var(--shadow-elevated)]"
        >
          <Phone className="w-5 h-5" strokeWidth={1.7} />
        </a>
      </MagneticButton>

      <MagneticButton strength={0.22} className="pointer-events-auto relative">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#15803D] text-white border border-white/20 shadow-[var(--shadow-elevated)] hover:bg-[#166534] transition-colors duration-300"
        >
          <FaWhatsapp className="w-6 h-6" />
        </a>
      </MagneticButton>
    </div>
  );
}
