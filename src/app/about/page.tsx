import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Eye, ShieldCheck, Target } from "lucide-react";
import { siteConfig } from "@/data/config";
import { teamMembers } from "@/data/team";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover HackTech's story, mission, vision, values, and leadership across IT engineering, GoMap real estate, and GoCars pre-owned automobiles.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency First",
    description:
      "Clear pricing cues, honest labelling, and direct communication across every service engagement.",
  },
  {
    icon: Compass,
    title: "Quiet Craftsmanship",
    description:
      "We prefer thoughtful proportion, lasting quality, and disciplined execution over loud trends.",
  },
  {
    icon: Target,
    title: "Accountability",
    description:
      "One agency standing behind its promises — from software launch to property visits and vehicle handovers.",
  },
  {
    icon: Eye,
    title: "Long-Term Vision",
    description:
      "Relationships designed to endure across changing digital, residential, and mobility milestones.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 border-b border-border/60 bg-bg">
        <img
          src="/images/about-studio.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-28 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#05161B]/95 via-[#05161B]/82 to-[#05161B]/58 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Our Story
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-fg leading-tight">
              {siteConfig.tagline}
            </h1>
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              HackTech was created with a simple conviction: discerning clients
              shouldn&apos;t have to lower their standards when moving between
              technology partners, property advisors, and pre-owned automotive
              dealers.
            </p>
          </div>
        </div>
      </section>

      {/* Story + Studio Visual */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-lg overflow-hidden border border-border bg-surface-muted">
            <img
              src="/images/about-studio.jpg"
              alt="Minimalist HackTech executive advisory suite with walnut table and soft daylight"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-fg leading-tight">
              Four specialist divisions. One disciplined mindset.
            </h2>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
              By bringing together <strong className="text-fg font-medium">IT &amp; Software</strong>,{" "}
              <strong className="text-fg font-medium">GoMap Real Estate</strong>,{" "}
              <strong className="text-fg font-medium">GoCars</strong>, and{" "}
              <strong className="text-fg font-medium">Skilled Labour Recruitment</strong> under
              a single brand architecture, HackTech removes unnecessary friction
              while preserving deep specialist focus inside each division.
            </p>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
              As the agency evolves, new verticals can be added seamlessly —
              governed by the same principles of visual calm, reliable
              documentation, and personal accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 glass-section border-y">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="luxury-card rounded-lg p-8 sm:p-10 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="glass-pill inline-flex items-center justify-center w-11 h-11 rounded-xl text-accent shrink-0">
                <Target className="w-5 h-5" strokeWidth={1.6} />
              </span>
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                Mission
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-fg">
              Deliver clarity in high-value decisions.
            </h2>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
              Whether commissioning custom software, buying a residence, or
              choosing a pre-owned vehicle, our mission is to make every step
              transparent, refined, and thoughtfully guided.
            </p>
          </div>

          <div className="luxury-card rounded-lg p-8 sm:p-10 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="glass-pill inline-flex items-center justify-center w-11 h-11 rounded-xl text-accent shrink-0">
                <Eye className="w-5 h-5" strokeWidth={1.6} />
              </span>
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                Vision
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-fg">
              Become a benchmark multi-service house.
            </h2>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
              To earn long-term client trust across diverse industries by
              holding every present and future HackTech division to the same
              uncompromising standard of service.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Core Values
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-fg">
              Principles we refuse to compromise.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="luxury-card rounded-lg p-7 space-y-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-accent/40 text-accent bg-accent/5">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-serif text-2xl text-fg">{val.title}</h3>
                  <p className="text-sm text-fg-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team (placeholders clearly marked) */}
      {/* <section className="py-12 sm:py-16 glass-section border-t">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                Leadership
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-fg">
                Meet the Team
              </h2>
            </div>
            <p className="text-xs text-fg-muted max-w-xs">
              Replace placeholder profiles in{" "}
              <code className="font-mono text-accent">src/data/team.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.id} className="luxury-card rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-accent/40 bg-accent/10 font-serif text-xl text-accent font-semibold">
                    {member.initials}
                  </span>
                  {member.isPlaceholder && (
                    <span className="px-2 py-0.5 rounded-full border border-border text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                      Placeholder
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-fg">{member.name}</h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-accent mt-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-fg-muted mt-0.5">{member.division}</p>
                </div>
                <p className="text-sm text-fg-muted leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-md bg-accent text-on-accent text-xs uppercase tracking-[0.15em] font-semibold hover:bg-accent-hover transition-colors"
            >
              Speak With Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section> */}
    </div>
  );
}
