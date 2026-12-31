/**
 * ============================================================================
 * IT & SOFTWARE PORTFOLIO PROJECTS DATA
 * ============================================================================
 * Real live projects have `isSample: false` and can include an optional
 * `href` (live URL), `linkLabel`, and `gallery` (array of screenshot URLs).
 */

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  clientType: string;
  year: string;
  isSample: boolean;
  shortDescription: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  /** Optional external link (e.g. https://gomap.in or Play Store link) */
  href?: string;
  linkLabel?: string;
  /** Optional full screenshot gallery opened inside a clean lightbox modal */
  gallery?: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "gomap-messenger-android-app",
    title: "GoMap Messenger — Android App",
    category: "Mobile Application",
    clientType: "GoMap (In-House Product)",
    year: "2026",
    isSample: false,
    shortDescription:
      "In-house Android app where users post properties and directly chat or call interested property owners — designed and engineered by HackTech IT & Software.",
    deliverables: ["Android App", "Property Posting", "In-App Chat", "Direct Call"],
    image:
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.21%20PM.jpeg",
    imageAlt: "GoMap Messenger Android App interface screenshot",
    href: "https://play.google.com/store/apps/details?id=com.gomap.in",
    linkLabel: "Get on Google Play",
    gallery: [
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.21%20PM.jpeg",
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.21%20PM%20(1).jpeg",
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.22%20PM%20(2).jpeg",
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.22%20PM%20(1).jpeg",
      "https://landmanagement.b-cdn.net/gomap-messenger-screenshots/WhatsApp%20Image%202026-10-22%20at%209.54.22%20PM.jpeg",
    ],
  },
  {
    slug: "gomap-in-website",
    title: "GoMap.in — Business Website",
    category: "Web Platform",
    clientType: "GoMap (In-House Product)",
    year: "2026",
    isSample: false,
    shortDescription:
      "Official promotional business website for GoMap showcasing real estate services, digital reach, and direct enquiry capture — built by HackTech IT & Software.",
    deliverables: ["Promotional Website", "Responsive UI", "SEO Setup", "Enquiry Flow"],
    image:
      "https://landmanagement.b-cdn.net/gomap.in/Screenshot%202026-12-31%20152252.png",
    imageAlt: "GoMap.in promotional business website desktop screenshot",
    href: "https://gomap.in",
    linkLabel: "Visit gomap.in",
    gallery: [
      "https://landmanagement.b-cdn.net/gomap.in/Screenshot%202026-12-31%20152252.png",
      "https://landmanagement.b-cdn.net/gomap.in/Screenshot%202026-12-31%20152042.png",
    ],
  },
  {
    slug: "meridian-wealth-portal-sample",
    title: "Meridian Advisory Web Platform",
    category: "Web Platform & Design System",
    clientType: "Sample Financial Advisory",
    year: "2026",
    isSample: true,
    shortDescription:
      "A serene client-facing flagship website and bespoke design system crafted for a boutique wealth advisory practice.",
    deliverables: ["Brand UI System", "Next.js Web App", "Responsive Architecture", "SEO Setup"],
    image: "/images/project-fintech.jpg",
    imageAlt: "Minimalist laptop and tablet displaying a calm dark luxury interface",
  },
];
