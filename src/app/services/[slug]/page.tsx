import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  services,
  getServiceBySlug,
  getOtherServices,
} from "@/data/services";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceDetailIT } from "@/components/ServiceDetailIT";

/** Only slugs defined in src/data/services.ts are statically generated; unknown slugs return 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = getOtherServices(service.slug);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative bg-bg text-fg overflow-hidden border-b border-border/60">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-38"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#05161B]/96 via-[#05161B]/82 to-[#05161B]/42"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-14 sm:pt-7 sm:pb-16 space-y-6">
          <div className="dark:[&_a]:text-[#CBD5E1] dark:[&_span]:text-[#93C5FD] dark:[&_svg]:text-[#64748B]">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.label },
              ]}
            />
          </div>

          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur-sm border border-border dark:border-white/15 text-[11px] uppercase tracking-[0.2em] text-fg dark:text-[#F2EFE8]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: service.accentDark }}
                aria-hidden="true"
              />
              {service.name}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] font-normal">
              {service.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-fg-muted dark:text-[#D4DAE3] leading-relaxed max-w-2xl">
              {service.heroSubtitle}
            </p>
            <div className="pt-3 flex flex-wrap gap-3.5">
              <a
                href="#service-enquiry"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-accent text-on-accent text-xs uppercase tracking-[0.15em] font-semibold hover:bg-accent-hover transition-all duration-300 shadow-[0_12px_32px_-10px_rgba(92,214,224,0.38)]"
              >
                Enquire About {service.label}
                <ArrowRight className="w-4 h-4" />
              </a>
              {service.secondaryCta && (
                <Link
                  href={service.secondaryCta.href}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-fg/20 dark:border-white/30 bg-white/65 dark:bg-white/10 backdrop-blur-xl text-fg dark:text-[#F1F5F9] text-xs uppercase tracking-[0.15em] font-medium hover:border-accent dark:hover:border-[#60A5FA] hover:text-accent dark:hover:text-[#93C5FD] hover:scale-[1.02] transition-all duration-300"
                >
                  {service.secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Features */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-[11px] uppercase tracking-[0.22em] font-medium"
              style={{ color: service.accentLight }}
            >
              Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-fg leading-tight">
              {service.name}
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-fg-muted">
              {service.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {service.features.map((feature) => (
              <div
                key={feature.title}
                className="luxury-card rounded-lg p-6 space-y-2.5"
              >
                <span
                  className="block w-8 h-0.5"
                  style={{ backgroundColor: service.accentLight }}
                  aria-hidden="true"
                />
                <h3 className="font-serif text-2xl text-fg">{feature.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division-Specific Promotional Showcase */}
      {service.template === "it" && <ServiceDetailIT />}

      {/* Process */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Our Process
            </p>
            <h2 className="font-serif text-4xl text-fg">
              How {service.label} Works
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((item) => (
              <div key={item.step} className="space-y-3 border-t border-accent/40 pt-5">
                <span className="font-serif text-4xl text-accent">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl text-fg">{item.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 bg-surface/55 border-y border-border/60">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              FAQs
            </p>
            <h2 className="font-serif text-4xl text-fg">
              {service.label} Questions
            </h2>
          </div>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Enquiry Form (service preselected!) */}
      <section id="service-enquiry" className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Direct Enquiry
            </p>
            <h2 className="font-serif text-4xl text-fg">
              Connect with {service.label}
            </h2>
            <p className="text-sm text-fg-muted">
              Your selected service is pre-filled below for a quicker response.
            </p>
          </div>
          <div className="luxury-card rounded-lg p-6 sm:p-8">
            <EnquiryForm
              defaultService={service.slug}
              submitLabel={`Enquire About ${service.label}`}
            />
          </div>
        </div>
      </section>

      {/* Other Services */}
      {otherServices.length > 0 && (
        <section className="py-12 sm:py-16 border-t border-border/60 bg-surface/45">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                Explore Further
              </p>
              <h2 className="font-serif text-4xl text-fg">
                Other HackTech Services
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {otherServices.map((other) => (
                <ServiceCard key={other.slug} service={other} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
