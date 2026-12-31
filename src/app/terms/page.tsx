import type { Metadata } from "next";
import { siteConfig } from "@/data/config";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for visiting and submitting enquiries on the ${siteConfig.name} website.`,
};

export default function TermsPage() {
  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pt-10 sm:pb-20 space-y-8">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
      />
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
          Legal
        </p>
        <h1 className="font-serif text-5xl text-fg">Terms of Use</h1>
        <p className="text-sm text-fg-muted">
          Standard website terms — have qualified counsel review for your
          business jurisdiction.
        </p>
      </header>

      <div className="space-y-7 text-sm sm:text-base leading-relaxed text-fg-muted">
        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">1. Use of Website</h2>
          <p>
            By accessing this website, you agree to use its information and
            enquiry forms solely for lawful purposes relating to{" "}
            {siteConfig.name}&apos;s IT, GoMap real estate, and GoCars services.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">2. Informational Content</h2>
          <p>
            Project descriptions, packages, real estate listings, and pre-owned
            vehicle details presented on this website are provided for general
            information. Any final commercial agreement, scope, pricing, or
            sale terms are governed solely by signed written contracts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">3. Intellectual Property</h2>
          <p>
            All brand assets, typography compositions, layout elements, and
            written copy on this website belong to {siteConfig.name} unless
            otherwise stated and may not be reproduced without written consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">4. Updates</h2>
          <p>
            We may update these terms as new services or features are introduced
            to the site. Continued use after updates constitutes acceptance of
            the revised terms.
          </p>
        </section>
      </div>
    </article>
  );
}
