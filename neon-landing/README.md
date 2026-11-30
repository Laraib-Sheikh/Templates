# Lumora — Neon SaaS Landing Page

A dark, high-impact landing page template for AI, developer-tool and infrastructure startups.
Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**. Made by **Dev Neon** — [devsneon.com](https://www.devsneon.com).

## What's included

- **Hero** with an animated particle and neon-grid canvas background, count-up stats and a scrolling logo strip
- **Manifesto** paragraph whose words light up as you scroll
- **[01] Products** bento grid with an animated orbit illustration
- **[02] Features** numbered accordion
- **[03] Process** four-step cards
- **[04] Analytics** bento: health donut, performance bars with hover values, latency by region, score ring, plus a stats marquee
- **[05] Pricing** with a monthly/yearly toggle and a team-seats counter that updates prices live
- **[06] FAQ**, call to action and a footer with a giant wordmark
- Scroll-reveal animations that respect "reduced motion" settings, and pause the canvas when it's off-screen
- No image files: every graphic is code, so it stays sharp at any size

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

## Customizing

| What | Where |
| --- | --- |
| All text, links, plans, FAQ, stats | `src/config/site.ts` |
| Accent color and dark palette | `src/app/globals.css` (`--neon` and friends) |
| Logo | `src/components/logo.tsx` |
| Section order | `src/app/page.tsx` |
| Animations (reveal, count-up, canvas) | `src/components/effects.tsx` |

**Change the accent color:** set `--neon` in `src/app/globals.css`. Buttons, glows, charts, the canvas and highlights all follow. Try `#3dfcff` (cyan), `#ff3df2` (magenta) or `#ffb13d` (amber).

**Highlight words in the hero:** wrap them in asterisks in `hero.title`, e.g. `"Ship *faster.*"`.

## Project structure

```
src/
├── app/
│   ├── globals.css         Design tokens and animations
│   ├── layout.tsx          Fonts and SEO metadata
│   └── page.tsx            Section order
├── components/
│   ├── sections/           Navbar, hero, products, features, process, analytics, pricing, FAQ/CTA/footer
│   ├── effects.tsx         Reveal, CountUp, ScrollText, NeonField canvas
│   ├── ui.tsx              Container, buttons, section headers, cards
│   └── logo.tsx
├── config/site.ts          All content
└── lib/utils.ts
```

## Deploying

Works on any Next.js host, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
