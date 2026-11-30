# Cipher — Cybersecurity SaaS Landing Page

A dark, electric-cyan landing page template for cybersecurity, threat-detection, XDR and compliance products. Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

By **Dev Neon** — [devsneon.com](https://devsneon.com)

## What's included

- **Hero**: split layout with an animated radar scope (`RadarField` canvas). A rotating sweep lights up blips as it passes, and a few red "alert" blips pulse. Includes counting stats and a HUD alert chip.
- **Compliance strip**: SOC 2, ISO 27001, GDPR, HIPAA and PCI DSS as styled text badges.
- **Live threat feed**: a panel that streams sample security events with severity badges (critical, high, medium, low). It pauses on hover or with the Pause button, stops while off-screen and announces new events politely to screen readers (`aria-live="polite"`).
- **Manifesto**: a paragraph whose words light up as you scroll.
- **How detection works**: a 3-step Collect, Analyze, Respond diagram. Each step has a mini log screen with an animated scan line, and beams travel between the steps.
- **Platform**: an accordion of product capabilities.
- **Pricing**: monthly/yearly toggle plus a protected-endpoints counter that recalculates every plan.
- **FAQ, call to action (with a radar backdrop) and footer.**
- Accessible: real buttons and links, visible focus rings, `aria-pressed` and `aria-live`. Respects `prefers-reduced-motion`: the radar freezes and the scan lines stop.
- Responsive from 375px phones to wide desktops.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Customizing

| What | Where |
| --- | --- |
| Brand name, nav, links, all copy, stats, compliance badges, feed events, plans, FAQ | `src/config/site.ts` |
| Colors (accent `--neon`, critical `--alert`, background, surfaces, text) | `src/app/globals.css` (`:root`) |
| Logo | `src/components/logo.tsx` |
| Radar speed, blip count, trail length | `RadarField` in `src/components/effects.tsx` (`period`, `blips`, `trail`) |
| Threat feed speed and number of rows | `INTERVAL` and `VISIBLE` in `src/components/sections/threat-feed.tsx` |
| Pricing unit (endpoints), default, step and max | `pricingUnit` in `src/config/site.ts` |
| Page title and meta description | `src/app/layout.tsx` and `site.description` |
| Section order | `src/app/page.tsx` |
| Fonts | `src/app/layout.tsx` (Geist and Geist Mono via `next/font`) |

Only list compliance certifications your product actually holds. The badges and feed events in this template are placeholders.

## Structure

```
src/
  app/
    globals.css        design tokens, animations (scan, beam, feed-in), utilities
    layout.tsx         fonts, metadata
    page.tsx           assembles the sections
  components/
    effects.tsx        Reveal, CountUp, ScrollText, RadarField (canvas)
    logo.tsx
    ui.tsx             Container, NeonButton, SectionHeader, Highlight, Card
    sections/
      navbar.tsx
      hero.tsx         hero + compliance strip
      threat-feed.tsx  live threat feed (client component)
      detection.tsx    Manifesto + how-detection-works diagram
      features.tsx     platform accordion
      pricing.tsx
      closing.tsx      FAQ, CTA, footer
  config/
    site.ts            all content
  lib/
    utils.ts           cn() helper
```

## License

See `LICENSE.md`.
