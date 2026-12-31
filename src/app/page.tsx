import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { generalFaqs } from "@/data/faqs";
import { buildWhatsAppUrl, siteConfig } from "@/data/config";
import { DivisionsMasterDetail } from "@/components/DivisionsMasterDetail";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { ServiceSpotlightTabs } from "@/components/ServiceSpotlightTabs";
import { TechEcosystemStrip } from "@/components/TechEcosystemStrip";
import { BlueprintCube3D } from "@/components/BlueprintCube3D";

const whyPillars = [
  {
    icon: Layers,
    eyebrow: "Cohesive Craft",
    title: "Unified Standard",
    description:
      "Every division — IT engineering, GoMap property advisory, and GoCars automotive advisory — operates under one disciplined bar of clarity and finish.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Clarity First",
    title: "Honest Presentation",
    description:
      "Straightforward capabilities, transparent communication, and clearly labelled sample content with zero hype or clutter.",
  },
  {
    icon: Compass,
    eyebrow: "Single Point",
    title: "One Advisory Desk",
    description:
      "Work with one responsive team instead of juggling disconnected vendors, inconsistent quality, and repeated briefs.",
  },
  {
    icon: Sparkles,
    eyebrow: "Modular Platform",
    title: "Built to Expand",
    description:
      "Architected cleanly so new HachTech services and case studies can be added effortlessly as your agency grows.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Share your goal — digital engineering, property advisory, or automotive guidance.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We outline a clear roadmap, service scope, or tailored consultation plan.",
  },
  {
    number: "03",
    title: "Refinement",
    description:
      "Review details openly and align on timelines, quality benchmarks, and expectations.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Attentive execution and handover backed by a single reliable point of contact.",
  },
];

const marqueeItems = [
  "IT & Software",
  "Real Estate & Layout Websites",
  "Websites & Mobile Apps",
  "Custom Software Systems",
  "GoMap Property Advisory",
  "Layout Digital Marketing",
  "GoCars Automotive Advisory",
  "Skilled Labour Recruitment",
  "One Agency. Multiple Solutions.",
];

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* ================================================================
          EDITORIAL SPLIT HERO (Full Light & Dark Adaptive)
          ================================================================ */}
      <section className="relative overflow-hidden border-b border-border/60 bg-bg">
        {/* Full-bleed Teal Blueprint hero background image */}
        <img
          src="/images/hero-agency.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#05161B]/85 via-[#05161B]/72 to-[#05161B]/95 pointer-events-none"
          aria-hidden="true"
        />
        <BlueprintCube3D />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 space-y-7">
            <p className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-pill text-[11px] uppercase tracking-[0.24em] text-accent">
              <span
                className="w-2 h-2 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              {siteConfig.tagline}
            </p>

            <h1 className="font-serif text-[2.75rem] sm:text-6xl xl:text-[4.5rem] leading-[1.03] font-normal tracking-[-0.025em] kinetic-text-hero">
              Precision across digital, property, and mobility.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-fg-muted max-w-xl">
              HachTech unites four specialist divisions —{" "}
              <strong className="text-fg font-medium">IT &amp; Software</strong>,{" "}
              <strong className="text-fg font-medium">GoMap</strong> real estate
              advisory,{" "}
              <strong className="text-fg font-medium">GoCars</strong> automotive
              advisory, and{" "}
              <strong className="text-fg font-medium">
                Skilled Labour Recruitment
              </strong>{" "}
              — under one refined, accountable agency.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <Link
                  href="/services"
                  className="btn-shine inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 rounded-full bg-accent text-on-accent text-xs uppercase tracking-[0.16em] font-semibold hover:bg-accent-hover transition-all duration-500 shadow-[0_14px_34px_-10px_rgba(92,214,224,0.38)]"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact#enquiry-form"
                  className="glass-pill inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full text-fg text-xs uppercase tracking-[0.16em] font-medium hover:text-accent"
                >
                  Start an Enquiry
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>

            {/* Clean Division Index Strip (display only, non-clickable) */}
            <div className="pt-6 border-t border-border/70 grid grid-cols-2 gap-y-3 gap-x-6 max-w-md">
              {services.map((service, i) => (
                <div key={service.slug} className="space-y-1">
                  {/* <p className="text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    0{i + 1}
                  </p> */}
                  <p className="font-serif text-lg sm:text-xl text-fg flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: service.accentDark }}
                      aria-hidden="true"
                    />
                    <span>{service.label}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Architectural Visual + Floating Division Chips */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-border/80 shadow-[var(--shadow-elevated)] bg-surface-muted aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4]">
              <img
                src="/images/hero-agency.jpg"
                alt="Minimalist HachTech architectural studio atrium"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#05161B]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              {/* Bottom caption inside visual */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4">
                <div className="px-4 py-2.5 rounded-2xl bg-[#05161B]/75 backdrop-blur-md border border-[#2B5761] text-[#E6F4F5]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#5CD6E0]">
                    Multi-Service Agency
                  </p>
                  <p className="font-serif text-lg sm:text-xl leading-snug">
                    IT &amp; Software · GoMap · GoCars · Recruitment
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Floating Accent Chips (desktop only, clean & balanced) */}
            <Link
              href="/services/it"
              className="hidden xl:flex animate-float items-center gap-3 absolute -top-5 -left-6 px-4 py-3 rounded-2xl glass-panel hover:border-it transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-it" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-fg">IT & Software</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  Web · Apps · Software
                </p>
              </div>
            </Link>

            <Link
              href="/services/gomap"
              className="hidden xl:flex animate-float-delayed items-center gap-3 absolute -bottom-5 -right-4 px-4 py-3 rounded-2xl glass-panel hover:border-gomap transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-gomap" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-fg">GoMap & GoCars</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  Dedicated Advisory
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Sleek Infinite Capabilities Marquee */}
        <div className="border-t border-border/60 glass-section py-3.5 overflow-hidden select-none">
          <div className="marquee-track items-center gap-10">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-fg-muted whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICES GRID (3 Flagship Divisions)
          ================================================================ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3.5 max-w-2xl">
              <p className="eyebrow-label">Our Divisions</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-fg leading-tight">
                Four specialist practices.
              </h2>
            </div>
            <Link
              href="/services"
              className="glass-pill inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full text-xs uppercase tracking-[0.16em] text-accent font-semibold self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <DivisionsMasterDetail />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="gold-rule" />
      </div>

      {/* ================================================================
          WHY HACHTECH — ASYMMETRIC BENTO GRID
          ================================================================ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3.5">
              <p className="eyebrow-label">Why HachTech</p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-tight kinetic-text">
                Built on restraint, clarity, and enduring trust.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-fg-muted max-w-sm leading-relaxed">
              Thoughtful design paired with clear communication across every
              present and future division.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const accent =
                index === 0
                  ? "var(--accent)"
                  : index === 1
                    ? "var(--accent-it)"
                    : index === 2
                      ? "var(--accent-gomap)"
                      : "var(--accent-gocars)";

              return (
                <Reveal key={pillar.title} delayMs={index * 80}>
                  <TiltCard accentColor={accent} maxTilt={3.5}>
                    <div className="luxury-card rounded-2xl p-8 sm:p-9 h-full flex flex-col justify-between gap-10 hover:!transform-none">
                      <div className="flex items-start justify-between gap-4 relative z-10">
                        <div className="flex items-center gap-3.5">
                          <span
                            className="glass-pill inline-flex items-center justify-center w-12 h-12 rounded-2xl"
                            style={{ color: accent }}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.6} />
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.18em] text-fg-muted font-medium">
                            {pillar.eyebrow}
                          </span>
                        </div>
                        <span className="font-serif text-4xl text-fg/12 select-none leading-none">
                          0{index + 1}
                        </span>
                      </div>
                      <div className="space-y-3 max-w-xl relative z-10">
                        <h3 className="font-serif text-3xl text-fg">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-fg-muted">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERACTIVE SERVICE SPOTLIGHT TABS + TECH STACK
          ================================================================ */}
      <section className="py-12 sm:py-16 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <p className="eyebrow-label">Interactive Overview</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-fg leading-tight">
              Services at a glance.
            </h2>
          </div>

          <ServiceSpotlightTabs />
          {/* <TechEcosystemStrip /> */}
        </div>
      </section>

      {/* ================================================================
          SELECTED DIGITAL WORK (IT Promotion Showcase)
          ================================================================ */}
      {/* <section className="py-12 sm:py-16 glass-section border-y">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-3">
              <p className="eyebrow-label !text-it">
                IT & Software — Sample Highlights
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-fg">
                Selected Digital Work
              </h2>
            </div>
            <Link
              href="/services/it"
              className="glass-pill inline-flex items-center gap-2 px-5 min-h-[44px] rounded-full text-xs uppercase tracking-[0.16em] text-it font-semibold self-start sm:self-auto"
            >
              Explore IT & Software
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 90}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* ================================================================
          CONNECTED HORIZONTAL PROCESS TIMELINE
          ================================================================ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <Reveal className="max-w-2xl space-y-3.5">
            <p className="eyebrow-label">How We Work</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-fg leading-tight">
              A calm, deliberate four-step process.
            </h2>
          </Reveal>

          <div className="relative">
            {/* Desktop connecting line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-accent/60 via-accent/30 to-transparent"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {processSteps.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 80}>
                  <div className="space-y-5 group">
                    <span className="glass-pill inline-flex items-center justify-center w-12 h-12 rounded-full font-serif text-xl text-accent font-semibold border-accent/40 hover:bg-accent hover:text-white transition-all duration-500">
                      {item.number}
                    </span>
                    <div className="luxury-card rounded-2xl p-6 space-y-2.5 h-full">
                      <h3 className="font-serif text-2xl text-fg">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-fg-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          TESTIMONIALS (clearly labelled placeholders)
          ================================================================ */}
      {/* <section className="py-12 sm:py-16 glass-section border-y">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="eyebrow-label">Client Perspectives</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-fg">
                Reserved for verified stories.
              </h2>
            </div>
            <p className="text-xs text-fg-muted max-w-xs">
              Placeholder slots shown honestly until verified client quotes are
              added in{" "}
              <code className="font-mono text-accent">
                src/data/testimonials.ts
              </code>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80}>
                <blockquote className="luxury-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-7 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex px-3 py-1 rounded-full border border-accent/35 bg-accent/10 text-[10px] uppercase tracking-[0.16em] text-accent font-semibold">
                        {item.isPlaceholder ? "Placeholder" : item.service}
                      </span>
                      <span className="font-serif text-4xl text-accent/30 leading-none select-none">
                        “
                      </span>
                    </div>
                    <p className="font-serif text-xl leading-relaxed text-fg italic">
                      {item.quote}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-border/70">
                    <p className="text-sm font-semibold text-fg">{item.author}</p>
                    <p className="text-xs text-fg-muted mt-0.5">
                      {item.role} · {item.service}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* ================================================================
          FAQ
          ================================================================ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center space-y-3.5">
            <p className="eyebrow-label">Questions & Answers</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-fg">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={generalFaqs} />
        </div>
      </section>

      {/* ================================================================
          EDITORIAL CONSULTATION / ENQUIRY BAND
          ================================================================ */}
      <section
        id="enquiry-form"
        className="py-12 sm:py-16 glass-section border-t"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <p className="eyebrow-label">Start a Conversation</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-fg leading-tight">
                Contact Us.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-fg-muted">
                Reach out to learn more about HachTech IT engineering, GoMap
                property advisory, or GoCars automotive advisory — our team will
                respond promptly.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={siteConfig.contact.phoneHref}
                className="luxury-card rounded-2xl p-4 flex items-center gap-4 group"
              >
                <span className="glass-pill inline-flex items-center justify-center w-10 h-10 rounded-full text-accent shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    Call Direct
                  </p>
                  <p className="text-sm font-medium text-fg">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-card rounded-2xl p-4 flex items-center gap-4 group"
              >
                <span className="glass-pill inline-flex items-center justify-center w-10 h-10 rounded-full text-gomap shrink-0">
                  <FaWhatsapp className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    WhatsApp
                  </p>
                  <p className="text-sm font-medium text-fg">
                    Instant message on WhatsApp
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="luxury-card rounded-2xl p-4 flex items-center gap-4 group"
              >
                <span className="glass-pill inline-flex items-center justify-center w-10 h-10 rounded-full text-accent shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    Email
                  </p>
                  <p className="text-sm font-medium text-fg truncate">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-10">
            <EnquiryForm submitLabel="Submit Enquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}
