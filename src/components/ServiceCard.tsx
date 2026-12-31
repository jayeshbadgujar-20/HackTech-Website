import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { CSSProperties } from "react";
import { TiltCard } from "./TiltCard";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const accentStyle = {
    "--card-accent": service.accentLight,
  } as CSSProperties;

  const topHighlights = service.features.slice(0, 3);
  const accentTextClass =
    service.accentKey === "it"
      ? "text-it"
      : service.accentKey === "gomap"
        ? "text-gomap"
        : service.accentKey === "gocars"
          ? "text-gocars"
          : service.accentKey === "recruitment"
            ? "text-[#A78BFA]"
            : "text-accent";
  const accentBtnClass =
    service.accentKey === "it"
      ? "border-it/45 bg-it/12 text-it hover:bg-it hover:border-it hover:text-white"
      : service.accentKey === "gomap"
        ? "border-gomap/45 bg-gomap/12 text-gomap hover:bg-gomap hover:border-gomap hover:text-white"
        : service.accentKey === "gocars"
          ? "border-gocars/45 bg-gocars/12 text-gocars hover:bg-gocars hover:border-gocars hover:text-white"
          : service.accentKey === "recruitment"
            ? "border-[#A78BFA]/45 bg-[#A78BFA]/12 text-[#A78BFA] hover:bg-[#7C3AED] hover:border-[#7C3AED] hover:text-white"
            : "border-accent/45 bg-accent/12 text-accent hover:bg-accent hover:border-accent hover:text-white";

  return (
    <TiltCard accentColor={service.accentLight} maxTilt={3.5}>
      <Link
        href={`/services/${service.slug}`}
        style={accentStyle}
        className="luxury-card group rounded-2xl overflow-hidden flex flex-col h-full focus-visible:outline-accent hover:!transform-none"
      >
        {/* Crisp static image frame (zero hover animation on image itself) */}
        <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-surface-muted/40">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#071C21]/72 via-[#071C21]/10 to-transparent"
            aria-hidden="true"
          />
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071C21]/70 backdrop-blur-md text-[11px] uppercase tracking-[0.16em] text-[#F1F5F9] border border-white/20">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: service.accentDark }}
              aria-hidden="true"
            />
            {service.label}
          </span>
          {/* <span className="absolute bottom-3.5 right-4 font-serif text-sm tracking-[0.06em] text-[#F1F5F9]/80">
            {service.process.length} Stages
          </span> */}
        </div>

        {/* Rich editorial card body */}
        <div className="relative z-10 p-6 sm:p-7 flex flex-col flex-1">
          <h3 className="font-serif text-2xl sm:text-[30px] text-fg leading-tight">
            {service.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">
            {service.shortDescription}
          </p>

          {/* Compact capability highlights */}
          <ul className="mt-5 pt-4 border-t border-border/60 space-y-2 flex-1">
            {topHighlights.map((item) => (
              <li
                key={item.title}
                className="flex items-center gap-2.5 text-xs text-fg/85"
              >
                <span
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full shrink-0"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${service.accentLight} 16%, transparent)`,
                    color: service.accentLight,
                  }}
                >
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <span className="truncate">{item.title}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-border/60 flex items-center justify-between">
            <span
              className={`text-xs uppercase tracking-[0.16em] font-semibold ${accentTextClass}`}
            >
              {service.ctaLabel}
            </span>
            <span
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-500 ease-out hover:scale-105 ${accentBtnClass}`}
            >
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.9} />
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
