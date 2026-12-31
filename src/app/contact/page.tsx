import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsAppUrl, siteConfig } from "@/data/config";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach HackTech by enquiry form, phone, WhatsApp, or email for IT engineering, GoMap real estate, and GoCars pre-owned vehicles.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 border-b border-border/60 bg-bg">
        <img
          src="/images/property-commercial.jpg"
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
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              Contact HackTech
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl text-fg leading-tight">
              Begin a quiet, direct conversation.
            </h1>
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              Reach our desk for IT project quotes, GoMap property viewings or
              listings, and GoCars test drives or valuations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
            <div className="glass-panel rounded-2xl p-7 space-y-6">
              <h2 className="font-serif text-3xl text-fg">Direct Channels</h2>

              <div className="space-y-5 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-4 group min-h-[44px]"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border text-accent shrink-0 hover:border-accent transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      Phone
                    </p>
                    <p className="text-fg font-medium mt-0.5">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group min-h-[44px]"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gomap/40 text-gomap shrink-0 hover:bg-gomap hover:text-white transition-colors">
                    <FaWhatsapp className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      WhatsApp
                    </p>
                    <p className="text-fg font-medium mt-0.5">
                      Chat instantly on WhatsApp
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-4 group min-h-[44px]"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border text-accent shrink-0 hover:border-accent transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      Email
                    </p>
                    <p className="text-fg font-medium mt-0.5 break-all">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border text-accent shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      Office
                    </p>
                    <p className="text-fg-muted mt-0.5 leading-relaxed">
                      {siteConfig.contact.cityStatePin}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-accent">
                <Clock className="w-4 h-4" />
                <h2 className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold">
                  Business Hours
                </h2>
              </div>
              <dl className="space-y-2.5 text-sm">
                {siteConfig.businessHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between gap-4 border-b border-border/50 pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-fg-muted">{row.days}</dt>
                    <dd className="text-fg font-medium text-right">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Enquiry Form */}
          <div id="enquiry-form" className="lg:col-span-7 scroll-mt-24 flex flex-col min-w-0">
            <div className="glass-panel rounded-2xl p-6 sm:p-9 space-y-6 flex-1">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl text-fg">
                  Send an Enquiry
                </h2>
                <p className="text-sm text-fg-muted">
                  Share a few details and we&apos;ll route your request to the right
                  HackTech division.
                </p>
              </div>
              <EnquiryForm submitLabel="Send Enquiry" />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-10 sm:py-14 glass-section border-t">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-3xl text-fg">Location Map</h2>
            <a
              href={siteConfig.contact.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-accent hover:underline min-h-[40px]"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full rounded-lg overflow-hidden border border-border bg-surface-muted">
            <iframe
              title="HackTech Office Map"
              src={siteConfig.contact.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
