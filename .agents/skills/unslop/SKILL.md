---
name: unslop
description: Remove generic AI-looking UI patterns and elevate luxury real estate landing pages with intentional typography, calm contrast, balanced spacing, and authentic visual hierarchy.
---

# Unslop — Anti-Generic Luxury UI Polish Skill

Use this skill whenever creating, reviewing, or redesigning UI pages in the **AVENORA landing pages** project so every page feels crafted by a senior design studio rather than auto-generated.

## 1. Visual Restraint & Color Discipline
- **Avoid neon/glaring glows:** Keep ambient gradient orbs muted (`opacity: 0.14–0.28`, large blur `100–140px`). Never drown headings or photos in bright purple/cyan glare.
- **Keep ink comfortable:** Prefer soft alabaster/platinum (`#e6e2dc` / `#ddd9e8`) on dark themes and deep charcoal/espresso/teal (`#0f2428` / `#1e1a15`) on light themes over harsh `#ffffff` / `#000000`.
- **Stick to 1 dominant surface + 1 accent + 1 quiet neutral:** Avoid rainbow borders, excessive pills, or competing callout styles in the same section.
- **True transparent logos:** Never wrap a transparent (`no bg`) SVG/PNG brand logo inside an awkward white box or thick pill on dark glass unless explicitly requested.

## 2. Typography & Copy Hierarchy
- **Max 2 font families per page:** One refined editorial display serif (`Cormorant Garamond`, `Playfair Display`, `Fraunces`, `Cinzel`, `Bodoni Moda`) paired with one clean sans-serif body (`Plus Jakarta Sans`, `DM Sans`, `Inter`, `Manrope`, `Outfit`, `Montserrat`).
- **Clear scale:** Hero `h1` should command focus; section `h2` stays balanced (`clamp(1.75rem, 3.2vw, 2.55rem)` desktop); body copy stays readable (`0.93–1rem`, `line-height: 1.6`).
- **Avoid cliché filler copy:** Keep brochure facts, verified contact details, and exact project roles accurate (`Project: AVENORA`, `Project Owner: Sri Sri Estate Pvt. Ltd.`, `Marketing Company: Vsquare`).

## 3. Layout & Symmetry Audit
- **No ragged uneven card rows:** Use `align-items: stretch` on multi-column card rows and `display: flex; flex-direction: column; height: 100%` so cards in the same row share one clean height and align buttons on one baseline.
- **No dead empty space inside boxes:** Balance form fields (`flex: 1` on textarea when pairing with a taller contact card), tighten padding (`24px` desktop, `18px 16px` mobile), and place useful content (like inline maps or advisor info) rather than leaving blank gaps.
- **No uncropped/overlapping heroes on mobile:** Never let text hide a hero entrance photo on `≤ 640px`. Stack cleanly: text first, crisp full uncropped image below (or omit background image on mobile and show it in a dedicated showcase card).

## 4. Images, Maps & Micro-Interactions
- **Respect aspect ratios:** Layout/sitemap previews must use `object-fit: contain` (never `cover` cropping plots or roads).
- **Refined motion:** Limit hover effects to pointer devices (`@media (hover: hover) and (pointer: fine)`). Use smooth `cubic-bezier(0.22, 1, 0.36, 1)` lift, subtle border glow, and gentle sheen sweeps — never jarring bounces.
- **Mobile-first sanity check:** Zero horizontal scroll (`overflow-x: hidden`), readable `tel:`/`mailto:` links (`overflow-wrap: anywhere`), comfortable tap targets (`≥ 40px` height), and compact floating WhatsApp CTAs.
