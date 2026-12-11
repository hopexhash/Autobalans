# Autobalans — Precisie in beweging

Website for **Autobalans**: autobanden (car tyres) and wieluitlijning (wheel alignment).
Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and Motion.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before going live — fill in the business details

All company information lives in **`src/content/site.ts`**. Fields that are `null`
show up on the site as clearly marked red, dashed placeholders ("Telefoonnummer volgt")
and are automatically left out of the structured data (JSON-LD), so search engines never
receive unverified information.

| Field | Used for |
| --- | --- |
| `phone`, `phoneE164` | Every appointment/call button (`tel:` links), header, floating mobile call button, footer, JSON-LD |
| `address` | Contact page, Google Maps embed + "Plan uw route" link, JSON-LD |
| `openingHours` | Opening hours table + `openingHoursSpecification` |
| `legalName`, `kvk` | Footer and privacy statement |
| `social` | Footer links (only rendered when provided) |

## Environment variables

Copy `.env.example` to `.env.local` (or set them in your hosting provider):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain, e.g. `https://www.autobalans.nl` — used for canonical URLs, sitemap, robots and Open Graph |

### Contact

Autobalans is reached **by phone only**: there is no contact form and no e-mail address.
All appointment buttons dial the number from `site.ts`.

## Structure

```
src/
  app/                 routes: / · /autobanden · /auto-uitlijnen · /over-ons · /contact · /privacyverklaring
                       + sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
  components/
    layout/            Header (sticky, transparent → solid, mobile menu), FloatingCall, Footer, Logo, smooth scroll, page transition
    sections/          Hero, Statement, Specialties, WheelLab, AlignmentLab, TyreRange, BrandStatement, Pillars, Contact, …
    visuals/           Wheel (layered SVG alloy wheel), Tread patterns, AlignmentBlueprint
    ui/                Button (magnetic), Reveal animations, Eyebrow, Marquee, Placeholder
    seo/               JSON-LD (LocalBusiness/AutoRepair, Service, BreadcrumbList, FAQPage)
  content/site.ts      business information + navigation
  fonts/               self-hosted Poppins (Latin subset, weights 400–800)
```

## Art direction & imagery

The visual identity is rendered in code — a layered alloy wheel with a fixed red caliper,
reactive studio lighting, tyre tread patterns, an engineering blueprint of an alignment rig and
a CSS 3D night road. This keeps the site extremely fast and fully on-brand.

To add real photography later (for example of the workshop), place optimised images in
`public/images/` and render them with `next/image`; the light, high-contrast art direction works
best with low-key, dramatically lit photos.

## Quality

- Lighthouse (mobile, simulated slow 4G): Performance ~91 · Accessibility 100 · Best practices 100 · SEO 100
- Respects `prefers-reduced-motion` (smooth scroll and animations are reduced)
- No horizontal overflow from 360px to 2560px; layouts recomposed per breakpoint
