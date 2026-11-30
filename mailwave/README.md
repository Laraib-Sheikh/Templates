# MailWave — Email Marketing SaaS Landing Page

A dark, neon-magenta landing page template for email marketing, newsletter and marketing-automation products. Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

By **Dev Neon** — [devsneon.com](https://devsneon.com)

## What's included

- **Hero**: centered headline over an animated canvas of flowing light waves (`WaveField`) with "emails" travelling along them, plus a mock campaign window with live-counting stats and a customer marquee.
- **Manifesto**: a paragraph whose words light up as you scroll.
- **Automation flow builder**: an interactive trigger → wait → condition → yes/no email flow. Nodes light up on hover, focus or click, the connectors leading to them animate, and a step inspector shows details.
- **Results bento**: attributed revenue area chart, open-rate sparkline, click-rate bars, list-growth breakdown and inbox placement. All charts are plain SVG/CSS with no chart library.
- **Integrations grid**: 12 fictional tools with initial-based logos and category filter buttons.
- **Toolkit**: an accordion of product features.
- **Pricing**: monthly/yearly toggle plus a contact-list-size slider that recalculates every plan.
- **FAQ, call to action and footer.**
- Accessible: real buttons and links, visible focus rings, `aria-pressed`, `aria-live` regions and labelled charts. Respects `prefers-reduced-motion`, and the hero animation pauses when it's off-screen.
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
| Brand name, nav, links, all copy, stats, flow steps, integrations, plans, FAQ | `src/config/site.ts` |
| Colors (accent `--neon`, secondary `--wave-2`, background, surfaces, text) | `src/app/globals.css` (`:root`) |
| Logo | `src/components/logo.tsx` |
| Hero wave animation (number, speed, height of waves) | `waves` array in `WaveField`, `src/components/effects.tsx` |
| Page title and meta description | `src/app/layout.tsx` and `site.description` |
| Section order | `src/app/page.tsx` |
| Pricing list sizes and price multipliers | `listSizes` in `src/config/site.ts` |
| Fonts | `src/app/layout.tsx` (Geist via `next/font`) |

The integration names and customer logos are fictional placeholders. Replace them with your real partners before going live.

## Structure

```
src/
  app/
    globals.css        design tokens, animations, utilities
    layout.tsx         fonts, metadata
    page.tsx           assembles the sections
  components/
    effects.tsx        Reveal, CountUp, ScrollText, WaveField (canvas)
    logo.tsx
    ui.tsx             Container, NeonButton, SectionHeader, Highlight, Card
    sections/
      navbar.tsx
      hero.tsx
      automation.tsx   Manifesto + automation flow builder
      results.tsx      campaign stats bento
      integrations.tsx
      features.tsx     toolkit accordion
      pricing.tsx
      closing.tsx      FAQ, CTA, footer
  config/
    site.ts            all content
  lib/
    utils.ts           cn() helper
```

## License

See `LICENSE.md`.
