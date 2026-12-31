import type { Metadata } from "next";
import { services } from "@/data/services";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ServiceCard } from "@/components/ServiceCard";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Services — IT, GoMap Real Estate & GoCars",
  description:
    "Explore all HachTech divisions: bespoke IT engineering, GoMap real estate buy/sell/rent advisory, and GoCars verified pre-owned vehicles.",
};

export default function ServicesPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 border-b border-border/60 bg-bg">
        <img
          src="/images/service-it.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#05161B]/95 via-[#05161B]/82 to-[#05161B]/58 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              All Divisions
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl text-fg leading-tight">
              One agency, multiple specialist disciplines.
            </h1>
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              Select a division below to explore offerings, curated listings,
              process details, and dedicated enquiry options.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Service Cards Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* General Quote Form */}
      <section className="py-12 sm:py-16 glass-section border-t">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Need Guidance?
            </p>
            <h2 className="font-serif text-4xl text-fg">
              Request a Tailored Quote
            </h2>
          </div>
          <div className="luxury-card rounded-lg p-6 sm:p-8">
            <EnquiryForm submitLabel="Request Quote" />
          </div>
        </div>
      </section>
    </div>
  );
}
