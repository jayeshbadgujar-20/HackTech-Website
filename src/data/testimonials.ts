/**
 * ============================================================================
 * TESTIMONIALS DATA (PLACEHOLDER ENTRIES)
 * ============================================================================
 * Per your instructions, NO fake testimonials are included here.
 * Replace these clearly marked placeholder slots with verified client quotes
 * once received.
 */

export interface TestimonialItem {
  id: string;
  isPlaceholder: boolean;
  quote: string;
  author: string;
  role: string;
  service: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "placeholder-it",
    isPlaceholder: true,
    quote:
      "[Verified client testimonial placeholder — Share how HackTech IT delivered your website, mobile app, or custom software project on time and with refined design.]",
    author: "[Client Name]",
    role: "[Role, Company]",
    service: "IT & Software",
  },
  {
    id: "placeholder-gomap",
    isPlaceholder: true,
    quote:
      "[Verified client testimonial placeholder — Share a buyer, seller, or tenant experience with GoMap's transparent property advisory.]",
    author: "[Client Name]",
    role: "[Homeowner / Investor]",
    service: "GoMap Real Estate",
  },
  {
    id: "placeholder-gocars",
    isPlaceholder: true,
    quote:
      "[Verified client testimonial placeholder — Share how GoCars helped a client buy or sell a verified pre-owned vehicle smoothly.]",
    author: "[Client Name]",
    role: "[Vehicle Owner]",
    service: "GoCars",
  },
  {
    id: "placeholder-recruitment",
    isPlaceholder: true,
    quote:
      "[Verified client testimonial placeholder — Share how HackTech Skilled Labour Recruitment delivered dependable, job-ready manpower for your project.]",
    author: "[Client Name]",
    role: "[Project Manager / Business Owner]",
    service: "Skilled Labour Recruitment",
  },
];
