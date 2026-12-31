/**
 * ============================================================================
 * TEAM DATA (PLACEHOLDER ENTRIES)
 * ============================================================================
 * Replace with real team member names, roles, and optional portraits.
 */

export interface TeamMember {
  id: string;
  isPlaceholder: boolean;
  name: string;
  role: string;
  division: string;
  bio: string;
  initials: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "founder-placeholder",
    isPlaceholder: true,
    name: "[Founder / Managing Director]",
    role: "Founder & Principal",
    division: "HachTech Leadership",
    bio: "[Replace with a concise 2-line bio highlighting leadership vision across technology, property, and automotive divisions.]",
    initials: "HT",
  },
  {
    id: "it-lead-placeholder",
    isPlaceholder: true,
    name: "[Head of Engineering]",
    role: "Technology & Design Lead",
    division: "IT & Software",
    bio: "[Replace with a short note on web engineering, mobile architecture, and product design oversight.]",
    initials: "IT",
  },
  {
    id: "gomap-lead-placeholder",
    isPlaceholder: true,
    name: "[Head of Real Estate]",
    role: "Property Advisory Lead",
    division: "GoMap",
    bio: "[Replace with a short note on residential and commercial advisory, documentation clarity, and client care.]",
    initials: "GM",
  },
  {
    id: "gocars-lead-placeholder",
    isPlaceholder: true,
    name: "[Head of Automotive]",
    role: "Pre-Owned Curator",
    division: "GoCars",
    bio: "[Replace with a short note on vehicle inspection standards, valuation fairness, and ownership handover.]",
    initials: "GC",
  },
  {
    id: "recruitment-lead-placeholder",
    isPlaceholder: true,
    name: "[Head of Recruitment]",
    role: "Skilled Workforce Lead",
    division: "Skilled Labour Recruitment",
    bio: "[Replace with a short note on trade screening, manpower sourcing, and project-ready deployment.]",
    initials: "SL",
  },
];
