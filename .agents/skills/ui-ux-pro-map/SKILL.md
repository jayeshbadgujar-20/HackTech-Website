---
name: ui-ux-pro-map
description: Senior UI/UX architecture guide for luxury real estate landing pages — covering layout systems, glassmorphism surfaces, conversion-focused CTAs, map/3D embeds, responsive breakpoints, and standalone HTML deployment.
---

# UI/UX Pro Map — Luxury Real Estate Landing Page Blueprint

Use this skill when designing, structuring, or auditing any **AVENORA** landing page to ensure high-converting UX, visual polish, and reliable cross-device deployment.

## 1. Page Architecture & Conversion Flow
Order sections to build trust and drive enquiries:
1. **Sticky Glass Navbar:** Brand logo (`no bg` inline SVG) + AVENORA + concise nav links (≤ 5) + 1 primary CTA button.
2. **Hero Section:** Clear value proposition, verified NMC/plot headline, brand role lockup (`Project: AVENORA · Owner: Sri Sri Estate Pvt. Ltd. · Marketing: Vsquare`), hero entrance photo (uncropped & unobstructed on desktop and mobile), and high-contrast primary + secondary CTAs.
3. **KPI / Trust Ribbon:** 4 concise proof points (`~4 Acres`, `39 NA Plots`, `NMC Limits`, `14+ Years Legacy`).
4. **Location & Connectivity:** Easy-to-scan distance chips/rows (Someshwar Waterfall, Temples, Ring Road, Schools, Hospital).
5. **Plot Size Showcase:** Show only **Smallest (`172.17 Sq. M.`)** and **Largest (`477.10 Sq. M.`)** plot footprints cleanly (no cluttered 39-plot dump unless requested).
6. **Infrastructure & Amenities:** Symmetrical 2×2 equal-height grid across the 4 brochure pillars.
7. **Interactive 3D Master View + Google Map:**
   - 3D card displays the layout preview image (`object-fit: contain`, zero cropping) linking to `https://avenora-3d.onvoroa.com/` with clear **"Click to view in 3D"** label.
   - Map card uses `.gmap-wrap` (`position: relative; overflow: hidden`) + full-area clickable `.gmap-click` overlay redirecting directly to the exact Google Maps pin (`target="_blank" rel="noopener"`).
8. **Corporate Legacy & Portfolio:** 14+ years, 42 completed, 04 ongoing + 6-category mosaic.
9. **Concierge Contact & Labeled Form:** Verified clickable `tel:`, `mailto:`, website, office address, and labeled form fields (`Full Name *`, `Phone *`, `Message`) matched in equal height with the contact card.
10. **Footer + Floating WhatsApp CTA:** Clean 3-column brand lockup + unique, theme-matched floating WhatsApp pill with pre-filled message to `+91 7559397999`.

## 2. Glassmorphism Surface Rules
- **Dark Glass:** `background: linear-gradient(150deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))`, `backdrop-filter: blur(22–28px) saturate(150–170%)`, `border: 1px solid rgba(..., 0.18–0.28)`.
- **Light Glass:** `background: linear-gradient(145deg, rgba(255,255,255,0.78), rgba(255,255,255,0.48))`, crisp `border: 1px solid rgba(255,255,255,0.92)`, soft tinted shadows.
- **Map Iframe Exception:** Disable `backdrop-filter` and `transform` on any card directly wrapping a Google Maps `<iframe>` (`:has(iframe[src*="maps.google.com"])`) to avoid Chrome GPU compositor clipping.

## 3. Responsive Breakpoints
- **Desktop (`> 960px`):** Multi-column bento/split grids, side-by-side heroes, full nav links.
- **Tablet (`641px–960px`):** Collapse 3/4-column grids to 2 columns; hide inline nav links if crowded.
- **Mobile (`≤ 640px`):** Single-column stacked sections, compact topbar, `2-col` compact KPI/connectivity grids, stacked hero (text → uncropped image), `240–250px` map height, `min-width: 0` on all grid children, zero horizontal overflow.

## 4. Standalone Deployment Checklist
- Keep every landing page **100% self-contained** (inline CSS, inline JS data, inline Base64 SVG/PNG logos) so any single `.html` file deploys directly on Netlify Drop with zero missing assets.
- Verify **only brochure-accurate** phone numbers, emails, website, and addresses appear on every page.
- Never include `index.html` back-links inside individual client-facing landing pages.
- Run a JS syntax check on all inline `<script>` tags after edits.
