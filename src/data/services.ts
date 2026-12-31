/**
 * ============================================================================
 * HACHTECH SERVICES DATA
 * ============================================================================
 * Single source of truth for all agency services.
 *
 * HOW TO ADD A NEW SERVICE:
 * 1. Copy one object inside `services` below and give it a unique `slug`.
 * 2. Place a matching cover image in `/public/images/` and reference it in `image`.
 * 3. Redeploy — the site will AUTOMATICALLY generate:
 *    - A card on `/` and `/services`
 *    - Its dedicated static route `/services/<slug>`
 *    - Header Services dropdown link
 *    - Footer Services link
 *    - Service option in every Enquiry / Quote form
 *    - Sitemap entry
 *
 * Built-in custom layouts exist for: "it", "gomap", "gocars".
 * Any new slug automatically uses the premium generic service page layout.
 */

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  label: string;
  shortDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  overview: string[];
  image: string;
  imageAlt: string;
  /** Light-mode accent color (used for subtle highlights, borders, pills) */
  accentLight: string;
  /** Dark-mode accent color (ensures strong contrast on #0A1526) */
  accentDark: string;
  /** Tailwind helper key for accent styling */
  accentKey: "it" | "gomap" | "gocars" | "recruitment" | "gold";
  /** SEO title and meta description for /services/[slug] */
  seoTitle: string;
  seoDescription: string;
  ctaLabel: string;
  /** Optional secondary CTA (e.g. "List Your Property") */
  secondaryCta?: { label: string; href: string };
  features: ServiceFeature[];
  process: ServiceStep[];
  faqs: ServiceFaqItem[];
  /** Custom layout type rendered by /services/[slug]/page.tsx */
  template: "it" | "gomap" | "gocars" | "generic";
}

export const services: ServiceItem[] = [
  {
    slug: "it",
    name: "IT & Software",
    label: "IT & Software",
    shortDescription:
      "Bespoke websites, real estate & layout project sites, mobile apps, and custom software engineered for clarity and scale.",
    heroTitle: "Digital architecture built to endure.",
    heroSubtitle:
      "From refined brand and plotting layout websites to mobile apps and tailored enterprise software, we craft technology with quiet precision.",
    overview: [
      "HachTech IT & Software partners with ambitious founders, real estate developers, layout owners, and established enterprises to design and engineer digital products that feel effortless to use and resilient under scale.",
      "Every engagement combines editorial design sensibility with modern engineering discipline — including dedicated project websites for GoMap plotting layouts, fast performance, accessible interfaces, and long-term maintainability without unnecessary complexity.",
    ],
    image: "/images/service-it.jpg",
    imageAlt: "Minimalist HachTech IT studio workspace with dark laptop and sapphire ambient light",
    accentLight: "#1D4ED8",
    accentDark: "#60A5FA",
    accentKey: "it",
    seoTitle: "IT & Software — Websites, Layout Sites, Mobile Apps & Custom Software | HachTech",
    seoDescription:
      "Explore HachTech IT & Software services: bespoke business websites, real estate & layout websites, iOS & Android mobile apps, and custom software.",
    ctaLabel: "Explore IT & Software",
    features: [
      {
        title: "Websites & Digital Flagships",
        description:
          "Responsive, fast-loading brand websites, corporate portals, and e-commerce platforms tailored for search visibility and conversion.",
      },
      {
        title: "Real Estate & Layout Websites",
        description:
          "Professional showcase websites for plotting layouts and property projects — featuring map location, plot highlights, brochure links, and direct WhatsApp enquiries.",
      },
      {
        title: "Mobile Applications",
        description:
          "Intuitive iOS and Android apps built for smooth daily workflows, customer engagement, and dependable offline resilience.",
      },
      {
        title: "Custom Software & Automation",
        description:
          "Bespoke dashboards, internal tools, booking systems, and API integrations designed around how your team actually operates.",
      },
      // {
      //   title: "UI/UX Design Systems",
      //   description:
      //     "Cohesive component libraries, typography scales, and accessible light/dark interfaces crafted for unmistakable brand authority.",
      // },
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Scope",
        description:
          "We map your business goals, user journeys, technical requirements, and delivery milestones before writing a line of code.",
      },
      {
        step: "02",
        title: "Design & Prototyping",
        description:
          "Interactive layouts and a bespoke visual system let you experience the product clearly and refine every detail early.",
      },
      {
        step: "03",
        title: "Engineering & QA",
        description:
          "Clean, modular development paired with responsive testing across mobile, tablet, and desktop breakpoints.",
      },
      {
        step: "04",
        title: "Launch & Care",
        description:
          "Smooth deployment, documentation, handover training, and optional ongoing maintenance as your business evolves.",
      },
    ],
    faqs: [
      {
        question: "How long does a typical website or software project take?",
        answer:
          "Static brand websites usually take 2 to 4 weeks. Custom web applications and mobile apps typically range from 6 to 14 weeks depending on scope and integrations.",
      },
      {
        question: "Do we own the source code after launch?",
        answer:
          "Yes. Upon project completion and final settlement, full ownership of your codebase, design files, and deployment configuration is handed over to you.",
      },
      {
        question: "Do you build websites for selling plots and layouts?",
        answer:
          "Yes. Through IT & Software, we build fast, mobile-friendly websites specifically for GoMap layouts and real estate projects to showcase highlights and generate direct buyer enquiries.",
      },
      {
        question: "Can you redesign an existing website while keeping its content?",
        answer:
          "Absolutely. We audit your existing site, preserve working features and SEO value, and elevate the design, speed, and mobile usability.",
      },
    ],
    template: "it",
  },
  {
    slug: "gomap",
    name: "GoMap Real Estate",
    label: "GoMap",
    shortDescription:
      "Property discovery, real estate advisory, and targeted digital marketing for residential and commercial layouts.",
    heroTitle: "Spaces chosen with discernment.",
    heroSubtitle:
      "Residential and commercial property advisory paired with focused digital marketing campaigns that help selling layouts reach genuine buyers.",
    overview: [
      "GoMap is built to simplify property discovery, real estate advisory, and layout promotion. Whether clients are exploring residential plots, commercial spaces, or marketing a new layout for sale, we bring clarity, structure, and personal guidance to every conversation.",
      "GoMap is powered by our in-house Android app (GoMap Messenger) — where users post properties and chat or call owners directly — along with our official promotional website at gomap.in, both built by HachTech IT & Software.",
    ],
    image: "/images/service-gomap.jpg",
    imageAlt: "Contemporary luxury minimalist villa at twilight with warm interior lighting and emerald courtyard",
    accentLight: "#15803D",
    accentDark: "#4ADE80",
    accentKey: "gomap",
    seoTitle: "GoMap Real Estate — Property Advisory & Layout Digital Marketing | HachTech",
    seoDescription:
      "Discover GoMap by HachTech: residential and commercial property advisory plus targeted digital marketing for layouts and real estate sales.",
    ctaLabel: "Explore GoMap",
    features: [
      {
        title: "Buy, Rent & Lease Advisory",
        description:
          "Curated apartments, villas, commercial spaces, and rentals matched to your budget, locality, and timeline with clear pricing and RERA guidance.",
      },
      {
        title: "Digital Marketing for Layouts",
        description:
          "Targeted social media campaigns, ad creatives, and local lead generation crafted to promote residential and commercial layouts for faster selling.",
      },
      {
        title: "Sell Your Property",
        description:
          "Discreet, high-presentation marketing and qualified buyer coordination with direct WhatsApp photo submission for fast listing setup.",
      },
      {
        title: "Guided Site Visits",
        description:
          "Private scheduled viewings with a single point of contact to answer pricing, locality, and documentation questions.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Shortlist & Filter",
        description:
          "Browse properties by location, buy or rent intent, type, budget, and BHK configuration to narrow down ideal matches.",
      },
      {
        step: "02",
        title: "Schedule a Visit",
        description:
          "Book a private walkthrough directly from any property page at a date and time that suits your calendar.",
      },
      {
        step: "03",
        title: "Due Diligence",
        description:
          "Review pricing breakdowns, RERA details, amenities, and key documentation alongside our advisory team.",
      },
      {
        step: "04",
        title: "Seamless Closure",
        description:
          "Coordinated negotiation, agreement readiness, and handover support from offer through keys.",
      },
    ],
    faqs: [
      {
        question: "Does GoMap have a mobile app and website?",
        answer:
          "Yes. GoMap is supported by our in-house Android app (GoMap Messenger), where users post properties and chat or call owners directly, and our official business website at gomap.in.",
      },
      {
        question: "Do you provide digital marketing for layout sales?",
        answer:
          "Yes. Along with GoMap property advisory, we plan and run targeted digital marketing campaigns to help plotting and commercial layout owners reach genuine buyers faster.",
      },
      {
        question: "Can I get a website for my layout along with marketing?",
        answer:
          "Absolutely. Our IT & Software division builds dedicated, mobile-friendly layout websites while GoMap handles digital promotion — giving you both under one roof.",
      },
      {
        question: "How do I enquire about GoMap advisory or layout promotion?",
        answer:
          "Submit your requirements through the enquiry form on this page or message our GoMap desk directly on WhatsApp to discuss your project.",
      },
    ],
    template: "generic",
  },
  {
    slug: "gocars",
    name: "GoCars",
    label: "GoCars",
    shortDescription:
      "Handpicked pre-owned cars with transparent mileage, ownership history, and structured condition reports.",
    heroTitle: "Pre-owned automobiles, thoughtfully curated.",
    heroSubtitle:
      "Buy or sell inspected used cars with GoCars — clear specifications, honest condition summaries, and effortless test drives.",
    overview: [
      "GoCars approaches pre-owned automotive advisory with calm transparency and careful attention to detail. Every consultation focuses on clear vehicle guidance, honest condition awareness, and straightforward support.",
      "Reach out through the enquiry form or WhatsApp to learn more about GoCars services, upcoming availability, or personalized automotive assistance.",
    ],
    image: "/images/service-gocars.jpg",
    imageAlt: "Luxury bronze grand tourer sedan in a minimalist architectural dark showroom",
    accentLight: "#8B5E34",
    accentDark: "#D4A373",
    accentKey: "gocars",
    seoTitle: "GoCars — Buy & Sell Verified Used Cars | HachTech",
    seoDescription:
      "Explore inspected pre-owned cars with transparent mileage, ownership history, and condition reports at GoCars by HachTech.",
    ctaLabel: "Explore GoCars",
    features: [
      {
        title: "Structured Condition Reports",
        description:
          "Clear ratings across exterior, interior, engine, tyres, and electrical systems before you step in for a drive.",
      },
      {
        title: "Transparent History",
        description:
          "Verified kilometres driven, registration year, fuel type, transmission, and owner number presented plainly on every card.",
      },
      {
        title: "Sell Your Car Simply",
        description:
          "Submit core vehicle specs in under two minutes and share walkaround photos directly over WhatsApp for a swift valuation.",
      },
      {
        title: "Private Test Drives",
        description:
          "Book a convenient test drive directly from any car detail page without high-pressure showroom queues.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discover & Compare",
        description:
          "Use instant filters for brand, model, budget, year, fuel, and transmission to compare vehicles that fit your lifestyle.",
      },
      {
        step: "02",
        title: "Inspect Condition",
        description:
          "Review the full specification sheet, gallery, ownership count, and structured condition report on each vehicle page.",
      },
      {
        step: "03",
        title: "Book a Test Drive",
        description:
          "Request a scheduled test drive online or confirm timing directly through WhatsApp.",
      },
      {
        step: "04",
        title: "Clear Paperwork",
        description:
          "Coordinated documentation review and ownership transfer guidance for a worry-free handover.",
      },
    ],
    faqs: [
      {
        question: "Are the cars currently shown real inventory?",
        answer:
          "The vehicles displayed here are clearly marked sample listings demonstrating GoCars filtering and detail pages. Replace them with real inventory in src/data/cars.ts.",
      },
      {
        question: "How do I send photos when selling my car?",
        answer:
          "After entering your car details on the Sell Your Car page, click the WhatsApp button to send exterior, interior, and odometer photos directly to our team.",
      },
      {
        question: "Can I trade in my existing vehicle?",
        answer:
          "Yes. Mention your current vehicle details when booking a test drive or submit it via the Sell Your Car form to discuss an exchange.",
      },
    ],
    template: "generic",
  },
  {
    slug: "skilled-labour-recruitment",
    name: "Skilled Labour Recruitment",
    label: "Recruitment",
    shortDescription:
      "Reliable sourcing and placement of skilled tradespeople, technicians, and project-ready workforce tailored to your operational needs.",
    heroTitle: "Dependable talent, ready for work.",
    heroSubtitle:
      "We connect contractors, factories, real estate sites, and growing businesses with verified, job-ready skilled workers and technicians.",
    overview: [
      "Finding dependable skilled manpower is often the biggest bottleneck for construction, infrastructure, manufacturing, and service businesses. HachTech Skilled Labour Recruitment streamlines sourcing so your projects stay on schedule.",
      "From trade screening and requirement matching to onboarding coordination, we focus on reliable, work-ready staffing solutions across short-term contracts and ongoing operational roles.",
    ],
    image: "/images/about-studio.jpg",
    imageAlt: "HachTech advisory office representing skilled labour recruitment services",
    accentLight: "#7C3AED",
    accentDark: "#A78BFA",
    accentKey: "recruitment",
    seoTitle: "Skilled Labour Recruitment — Reliable Workforce Solutions | HachTech",
    seoDescription:
      "Hire dependable skilled labour, technicians, and site-ready manpower through HachTech Skilled Labour Recruitment.",
    ctaLabel: "Explore Recruitment",
    features: [
      {
        title: "Skilled Trade Sourcing",
        description:
          "Targeted sourcing for electricians, plumbers, welders, masons, carpenters, machine operators, and site supervisors.",
      },
      {
        title: "Screening & Verification",
        description:
          "Practical skill assessment and basic background checks to ensure candidates match your site and safety requirements.",
      },
      {
        title: "Project & Contract Staffing",
        description:
          "Flexible manpower deployment tailored for construction timelines, layout development, and seasonal industrial demand.",
      },
      {
        title: "Onboarding Coordination",
        description:
          "Clear communication between employers and workers to minimize downtime, delays, and replacement friction.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Requirement Brief",
        description:
          "Share required trades, headcount, experience level, work location, and joining timeline.",
      },
      {
        step: "02",
        title: "Candidate Sourcing",
        description:
          "We shortlist suitable skilled workers and technicians matched closely to your project scope.",
      },
      {
        step: "03",
        title: "Skill Review",
        description:
          "Review shortlisted profiles, trade experience, and availability before confirming mobilization.",
      },
      {
        step: "04",
        title: "Deployment & Support",
        description:
          "Smooth joining coordination with responsive follow-up for ongoing workforce requirements.",
      },
    ],
    faqs: [
      {
        question: "What types of skilled workers do you help recruit?",
        answer:
          "We support recruitment for technical and trade roles including electricians, plumbers, carpenters, welders, masons, machine operators, drivers, and site supervisors.",
      },
      {
        question: "Can we request workers for a specific project timeline?",
        answer:
          "Yes. You can share your project duration, headcount, and location via the enquiry form to discuss flexible staffing options.",
      },
      {
        question: "How do I submit a manpower requirement?",
        answer:
          "Fill out the enquiry form below with Skilled Labour Recruitment selected, or message us directly on WhatsApp with your trade requirements.",
      },
    ],
    template: "generic",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getOtherServices(currentSlug: string): ServiceItem[] {
  return services.filter((service) => service.slug !== currentSlug);
}
