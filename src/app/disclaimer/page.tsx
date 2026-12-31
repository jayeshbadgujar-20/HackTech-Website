import type { Metadata } from "next";
import { siteConfig } from "@/data/config";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Important disclaimer regarding sample listings, placeholders, and general information on ${siteConfig.name}.`,
};

export default function DisclaimerPage() {
  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pt-10 sm:pb-20 space-y-8">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
      />
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
          Legal
        </p>
        <h1 className="font-serif text-5xl text-fg">Disclaimer</h1>
      </header>

      <div className="space-y-7 text-sm sm:text-base leading-relaxed text-fg-muted">
        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">Sample Listings & Placeholders</h2>
          <p>
            Any property entry, RERA identifier, vehicle listing, case study,
            team member card, or testimonial marked as{" "}
            <strong className="text-fg">Sample</strong> or{" "}
            <strong className="text-fg">Placeholder</strong> is provided solely
            to demonstrate website structure and filtering capabilities. It does
            not constitute a live offer for sale, lease, or verified client
            endorsement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">Independent Verification</h2>
          <p>
            Prospective property buyers, tenants, and vehicle purchasers should
            independently verify original documentation, statutory registrations,
            physical condition, and pricing prior to entering any transaction
            with {siteConfig.name} or third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">External Links</h2>
          <p>
            Links to external platforms such as WhatsApp, maps, or social media
            are offered for convenience. {siteConfig.name} is not responsible
            for the availability or policies of external websites.
          </p>
        </section>
      </div>
    </article>
  );
}
