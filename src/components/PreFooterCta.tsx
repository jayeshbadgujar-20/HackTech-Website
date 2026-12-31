"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Download, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsAppUrl, siteConfig } from "@/data/config";

export function PreFooterCta() {
  const pathname = usePathname() || "/";
  if (pathname === "/contact" || pathname === "/contact/") return null;

  return (
    <section className="relative z-10 border-t border-border/60 glass-section">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="eyebrow-label">Ready to Begin?</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-fg leading-tight">
            Let&apos;s discuss IT &amp; Software, GoMap, GoCars, or Recruitment.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            className="glass-pill inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full text-xs uppercase tracking-[0.14em] font-medium text-fg hover:text-accent"
          >
            <Phone className="w-4 h-4 text-accent" />
            Call Now
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#15803D] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#166534] transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            WhatsApp
          </a>
          {siteConfig.brochurePath && (
            <a
              href={siteConfig.brochurePath}
              download
              className="glass-pill inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full text-xs uppercase tracking-[0.14em] font-medium text-fg hover:text-accent"
            >
              <Download className="w-4 h-4" />
              Profile PDF
            </a>
          )}
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-accent text-on-accent text-xs uppercase tracking-[0.14em] font-semibold hover:bg-accent-hover transition-colors"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
