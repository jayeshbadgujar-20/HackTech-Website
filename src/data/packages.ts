/**
 * ============================================================================
 * IT SERVICE PACKAGES DATA
 * ============================================================================
 * Edit pricing, timelines, and deliverables here. Use clearly transparent
 * starting prices or "Custom Quote" labels.
 */

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string;
  timeline: string;
  highlighted?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export const itPackages: PackageItem[] = [
  {
    id: "essential",
    name: "Signature Website",
    subtitle: "For emerging brands & studios",
    priceLabel: "Custom Quote",
    timeline: "2 – 3 Weeks",
    description:
      "A bespoke, fast-loading responsive website crafted to establish immediate credibility and capture enquiries cleanly.",
    features: [
      "Up to 6 custom-designed pages",
      "Light & dark theme architecture",
      "Mobile-first responsive layout",
      "SEO metadata & sitemap setup",
      "Enquiry form with spam protection",
    ],
    ctaLabel: "Request Quote",
  },
  {
    id: "growth",
    name: "Digital Flagship",
    subtitle: "For multi-service & scaling businesses",
    priceLabel: "Custom Quote",
    timeline: "4 – 6 Weeks",
    highlighted: true,
    description:
      "A comprehensive multi-section web platform with dynamic data-driven routes, interactive filtering, and tailored brand UI.",
    features: [
      "Unlimited data-driven service or listing pages",
      "Custom design system & component library",
      "Client-side search, filters & sorting",
      "WhatsApp & multi-form lead routing",
      "Performance & accessibility audit",
      "Handover guide & post-launch support",
    ],
    ctaLabel: "Start Your Project",
  },
  {
    id: "bespoke",
    name: "Apps & Custom Software",
    subtitle: "For tailored operational systems",
    priceLabel: "Custom Quote",
    timeline: "8 – 14 Weeks",
    description:
      "End-to-end engineering for iOS/Android mobile apps, internal dashboards, workflow automation, and custom APIs.",
    features: [
      "Product discovery & architecture blueprint",
      "Interactive UX prototypes before build",
      "Mobile apps (iOS / Android) or web software",
      "Third-party API & payment integrations",
      "QA across devices & staged deployment",
      "Full source code ownership on handover",
    ],
    ctaLabel: "Discuss Scope",
  },
];
