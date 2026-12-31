import { Check } from "lucide-react";
import { projects } from "@/data/projects";
import { itPackages } from "@/data/packages";
import { ProjectCard } from "./ProjectCard";

export function ServiceDetailIT() {
  return (
    <>
      {/* Portfolio */}
      <section className="py-12 sm:py-16 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-it font-medium">
                Selected Work
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-fg">
                Portfolio Case Studies
              </h2>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      {/* <section className="py-12 sm:py-16 bg-surface/60 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-it font-medium">
              Engagement Tiers
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-fg">
              Structured Packages
            </h2>
            <p className="text-sm sm:text-base text-fg-muted">
              Every project receives a clear proposal and timeline prior to kick-off.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {itPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`luxury-card rounded-lg p-7 sm:p-8 flex flex-col ${
                  pkg.highlighted ? "ring-1 ring-it border-it/60" : ""
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-it font-medium">
                      {pkg.timeline}
                    </p>
                    {pkg.highlighted && (
                      <span className="px-2.5 py-0.5 rounded-full bg-it text-white text-[10px] uppercase tracking-[0.14em]">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl text-fg">{pkg.name}</h3>
                  <p className="text-xs text-fg-muted">{pkg.subtitle}</p>
                </div>

                <p className="mt-6 font-serif text-3xl text-accent">
                  {pkg.priceLabel}
                </p>
                <p className="mt-3 text-sm text-fg-muted leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-border/70 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-fg/90"
                    >
                      <Check className="w-4 h-4 text-it shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#service-enquiry"
                  className={`mt-8 inline-flex items-center justify-center min-h-[46px] rounded-md text-xs uppercase tracking-[0.14em] font-medium transition-colors ${
                    pkg.highlighted
                      ? "bg-it text-white hover:opacity-90"
                      : "border border-border text-fg hover:border-accent hover:text-accent"
                  }`}
                >
                  {pkg.ctaLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </>
  );
}
