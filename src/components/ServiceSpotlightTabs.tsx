"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";

export function ServiceSpotlightTabs() {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug || "it");
  const current =
    services.find((service) => service.slug === activeSlug) || services[0];

  if (!current) return null;

  const accentBadge =
    current.accentKey === "it"
      ? "bg-it/12 text-it border-it/30"
      : current.accentKey === "gomap"
        ? "bg-gomap/12 text-gomap border-gomap/30"
        : current.accentKey === "gocars"
          ? "bg-gocars/12 text-gocars border-gocars/30"
          : current.accentKey === "recruitment"
            ? "bg-[#A78BFA]/12 text-[#A78BFA] border-[#A78BFA]/30"
            : "bg-accent/12 text-accent border-accent/30";

  const accentBtn =
    current.accentKey === "it"
      ? "bg-it text-on-accent hover:opacity-90"
      : current.accentKey === "gomap"
        ? "bg-gomap text-on-accent hover:opacity-90"
        : current.accentKey === "gocars"
          ? "bg-gocars text-on-accent hover:opacity-90"
          : current.accentKey === "recruitment"
            ? "bg-[#7C3AED] text-white hover:opacity-90"
            : "bg-accent text-on-accent hover:bg-accent-hover";

  return (
    <div className="space-y-8">
      {/* Tab pills */}
      <div
        role="tablist"
        aria-label="HackTech Services"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {services.map((service) => {
          const isActive = service.slug === current.slug;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSlug(service.slug)}
              className={`min-h-[44px] px-5 rounded-full text-xs uppercase tracking-[0.15em] font-semibold border transition-all duration-300 cursor-pointer inline-flex items-center gap-2 ${
                isActive
                  ? "bg-fg text-bg border-fg shadow-md"
                  : "glass-pill text-fg-muted hover:text-fg"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: service.accentLight }}
                aria-hidden="true"
              />
              {service.label}
            </button>
          );
        })}
      </div>

      {/* Active service spotlight panel */}
      <div
        role="tabpanel"
        className="glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden border border-border/70 bg-surface-muted/40">
          <img
            src={current.image}
            alt={current.imageAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold ${accentBadge}`}
          >
            {current.name}
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl text-fg leading-tight">
            {current.heroTitle}
          </h3>
          <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
            {current.heroSubtitle}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {current.features.map((feat) => (
              <li
                key={feat.title}
                className="flex items-start gap-2.5 text-sm text-fg/90"
              >
                <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{feat.title}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/services/${current.slug}`}
              className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 ${accentBtn}`}
            >
              {current.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="glass-pill inline-flex items-center justify-center min-h-[46px] px-6 rounded-full text-xs uppercase tracking-[0.15em] font-medium text-fg"
            >
              Request Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
