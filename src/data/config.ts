/**
 * ============================================================================
 * HACHTECH SITE CONFIGURATION
 * ============================================================================
 * Edit this single file to update your contact details, social links,
 * business hours, SEO base URL, and form submission provider/key.
 */

export type FormProvider = "web3forms" | "formspree";

export interface SiteConfig {
  name: string;
  tagline: string;
  shortDescription: string;
  siteUrl: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    /** Digits only with country code (e.g. 919876543210) — used for wa.me links */
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    /** Google Maps embed URL (replace with your exact office pin embed URL) */
    mapEmbedUrl: string;
    /** Direct link to open location in Google Maps */
    mapLinkUrl: string;
  };
  businessHours: Array<{ days: string; hours: string }>;
  social: {
    instagram: string;
    linkedin: string;
    x: string;
    youtube: string;
  };
  /**
   * Form submission settings (no backend required).
   * - Web3Forms: get a free access key at https://web3forms.com and paste it below.
   * - Formspree: switch provider to "formspree" and paste your form ID (e.g. "xayzabcd").
   * Until you replace the placeholder key, forms will validate and show a clear
   * setup notice instead of silently failing.
   */
  forms: {
    provider: FormProvider;
    web3formsAccessKey: string;
    formspreeFormId: string;
    subjectPrefix: string;
  };
  /** Optional Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX"). Leave blank to disable. */
  analytics: {
    gaMeasurementId: string;
  };
  /** Optional path to a company profile PDF in /public (e.g. "/hachtech-profile.pdf"). Leave blank to hide button. */
  brochurePath: string;
}

export const siteConfig: SiteConfig = {
  name: "HachTech",
  tagline: "One Agency. Multiple Solutions.",
  shortDescription:
    "HachTech is a multi-service agency bringing together bespoke IT engineering, curated real estate advisory through GoMap, and verified pre-owned automobiles through GoCars.",
  siteUrl: "https://hachtech.example.com", // TODO: Replace with your live domain before deploying
  contact: {
    phoneDisplay: "+91 86985 61444",
    phoneHref: "tel:+918698561444",
    whatsappNumber: "918698561444",
    whatsappDefaultMessage:
      "Hello HachTech, I would like to enquire about your services.",
    email: "hello@hachtech.example.com", // TODO: Replace with your real email address
    addressLine1: "Nashik",
    addressLine2: "Maharashtra",
    cityStatePin: "Nashik, Maharashtra, India",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=73.740%2C19.960%2C73.840%2C20.040&layer=mapnik&marker=19.9975%2C73.7898",
    mapLinkUrl: "https://maps.google.com/?q=Nashik,+Maharashtra,+India",
  },
  businessHours: [
    { days: "Monday – Friday", hours: "9:30 AM – 7:00 PM" },
    { days: "Saturday", hours: "10:00 AM – 5:00 PM" },
    { days: "Sunday", hours: "By Private Appointment" },
  ],
  social: {
    instagram: "https://instagram.com", // TODO: Replace with your profile URL
    linkedin: "https://linkedin.com", // TODO: Replace with your profile URL
    x: "https://x.com", // TODO: Replace with your profile URL
    youtube: "https://youtube.com", // TODO: Replace with your profile URL
  },
  forms: {
    provider: "web3forms",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY", // TODO: Replace with your Web3Forms key
    formspreeFormId: "YOUR_FORMSPREE_FORM_ID", // TODO: Only needed if provider is "formspree"
    subjectPrefix: "HachTech Enquiry",
  },
  analytics: {
    gaMeasurementId: "", // TODO: Paste your GA4 Measurement ID (e.g. "G-XXXXXXXXXX") when ready
  },
  brochurePath: "", // TODO: Drop hachtech-profile.pdf into /public and set "/hachtech-profile.pdf"
};

/** Helper to construct a WhatsApp URL with a prefilled message */
export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message || siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
