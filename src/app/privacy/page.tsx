import type { Metadata } from "next";
import { siteConfig } from "@/data/config";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy explaining how ${siteConfig.name} handles enquiry submissions and browser preferences.`,
};

export default function PrivacyPage() {
  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-16 sm:pt-10 sm:pb-20 space-y-8">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
          Legal
        </p>
        <h1 className="font-serif text-5xl text-fg">Privacy Policy</h1>
        <p className="text-sm text-fg-muted">
          Effective template — replace bracketed details with your legal
          entity&apos;s jurisdiction prior to publishing.
        </p>
      </header>

      <div className="space-y-7 text-sm sm:text-base leading-relaxed text-fg-muted">
        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">1. Static Website Architecture</h2>
          <p>
            This website operates as a static site without user accounts, login
            systems, internal databases, or file upload storage. Only your
            preferred display theme (light or dark) is stored locally inside
            your browser via <code className="font-mono text-fg">localStorage</code>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">2. Enquiry & Form Submissions</h2>
          <p>
            When you submit an enquiry, quote request, visit booking, or
            sell-request form, the information you provide (such as name, email,
            phone number, and message) is forwarded directly to{" "}
            {siteConfig.name} via our configured third-party form delivery
            provider (Web3Forms or Formspree). We use this data strictly to
            respond to your request.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">3. WhatsApp & External Links</h2>
          <p>
            Optional WhatsApp links and map embeds connect you to third-party
            services governed by their own privacy policies. Sending property or
            vehicle photographs occurs directly inside WhatsApp rather than on
            this website.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-3xl text-fg">4. Contact</h2>
          <p>
            For any privacy-related enquiry or data removal request, please
            write to{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-accent hover:underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
