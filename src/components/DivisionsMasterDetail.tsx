"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";

function getAccentClasses(accentKey: string) {
  switch (accentKey) {
    case "it":
      return {
        borderActive: "border-it/60",
        dot: "bg-it",
        badge: "bg-it/12 text-it border-it/35",
        text: "text-it",
        btn: "bg-it text-on-accent hover:opacity-90",
      };
    case "gomap":
      return {
        borderActive: "border-gomap/60",
        dot: "bg-gomap",
        badge: "bg-gomap/12 text-gomap border-gomap/35",
        text: "text-gomap",
        btn: "bg-gomap text-on-accent hover:opacity-90",
      };
    case "gocars":
      return {
        borderActive: "border-gocars/60",
        dot: "bg-gocars",
        badge: "bg-gocars/12 text-gocars border-gocars/35",
        text: "text-gocars",
        btn: "bg-gocars text-on-accent hover:opacity-90",
      };
    case "recruitment":
      return {
        borderActive: "border-[#A78BFA]/60",
        dot: "bg-[#A78BFA]",
        badge: "bg-[#A78BFA]/12 text-[#A78BFA] border-[#A78BFA]/35",
        text: "text-[#A78BFA]",
        btn: "bg-[#7C3AED] text-white hover:opacity-90",
      };
    default:
      return {
        borderActive: "border-accent/60",
        dot: "bg-accent",
        badge: "bg-accent/12 text-accent border-accent/35",
        text: "text-accent",
        btn: "bg-accent text-on-accent hover:bg-accent-hover",
      };
  }
}

export function DivisionsMasterDetail() {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug || "it");
  const current =
    services.find((service) => service.slug === activeSlug) || services[0];

  if (!current) return null;
  const activeAccent = getAccentClasses(current.accentKey);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Master List */}
      <div
        role="tablist"
        aria-label="HackTech Divisions"
        className="lg:col-span-5 flex flex-col gap-3"
      >
        {services.map((service, idx) => {
          const isActive = service.slug === current.slug;
          const accent = getAccentClasses(service.accentKey);

          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSlug(service.slug)}
              className={`w-full text-left rounded-2xl p-5 border transition-colors duration-300 cursor-pointer flex items-center justify-between gap-4 min-h-[78px] ${
                isActive
                  ? `bg-[#082027] ${accent.borderActive} shadow-[0_14px_34px_-18px_rgba(0,0,0,0.65)]`
                  : "bg-[#05161B]/60 border-border/70 hover:border-border hover:bg-[#082027]/70"
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="font-mono text-xs text-fg-muted mt-1 shrink-0">
                  0{idx + 1}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${accent.dot}`}
                      aria-hidden="true"
                    />
                    <span className="font-serif text-xl sm:text-2xl text-fg leading-tight truncate">
                      {service.name}
                    </span>
                  </div>
                  <p className="text-xs text-fg-muted line-clamp-1 pl-[18px]">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <ArrowRight
                className={`w-4 h-4 shrink-0 ${
                  isActive ? accent.text : "text-fg-muted/50"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right Detail Panel (text-focused, no image) */}
      <div
        role="tabpanel"
        className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col gap-6 justify-between"
      >
        <div className="space-y-4">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold ${activeAccent.badge}`}
          >
            <span
              className={`w-2 h-2 rounded-full ${activeAccent.dot}`}
              aria-hidden="true"
            />
            {current.label}
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl text-fg leading-tight">
            {current.name}
          </h3>
          <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
            {current.shortDescription}
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border/60">
          {current.features.map((feat) => (
            <li
              key={feat.title}
              className="flex items-start gap-2.5 text-sm text-fg/90"
            >
              <Check
                className={`w-4 h-4 shrink-0 mt-0.5 ${activeAccent.text}`}
                strokeWidth={2.2}
              />
              <span>{feat.title}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-border/60 flex flex-wrap items-center gap-3">
          <Link
            href={`/services/${current.slug}`}
            className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition-opacity duration-300 ${activeAccent.btn}`}
          >
            {current.ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact#enquiry-form"
            className="glass-pill inline-flex items-center justify-center min-h-[46px] px-6 rounded-full text-xs uppercase tracking-[0.15em] font-medium text-fg"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
