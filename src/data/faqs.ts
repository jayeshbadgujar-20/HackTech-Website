/**
 * ============================================================================
 * GENERAL FAQ DATA
 * ============================================================================
 * Displayed on the Home page and general enquiry areas.
 * Service-specific FAQs live inside src/data/services.ts.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const generalFaqs: FaqItem[] = [
  {
    question: "How does working with a multi-service agency like HachTech help?",
    answer:
      "You get one consistent standard of professionalism across IT & Services, GoMap real estate advisory, and GoCars pre-owned vehicles — with a single contact point for enquiries and follow-through.",
  },
  {
    question: "Will HachTech add more services in the future?",
    answer:
      "Yes. This website is engineered so new divisions can be added quickly from a single data file, automatically updating the navigation, services grid, enquiry options, and dedicated route.",
  },
  {
    question: "How do I request a quote or schedule a consultation?",
    answer:
      "Use any enquiry form on the website, click 'Get a Quote' in the header, or reach out directly via WhatsApp or phone. Submissions route straight to our email inbox.",
  },
  {
    question: "Are the properties, cars, and client quotes shown here live?",
    answer:
      "No. To maintain complete honesty, sample listings and testimonial placeholders are clearly labelled. You can replace them with verified data in the src/data folder at any time.",
  },
  {
    question: "Does the website support both desktop and mobile users?",
    answer:
      "Yes. Every page is crafted mobile-first, tested across compact phones through wide desktop screens, and includes both light and dark themes tailored to your device preference.",
  },
];
