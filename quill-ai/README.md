# Quill — AI Writing Assistant SaaS Template

A complete website and app template for an AI writing product, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
It has an editorial look (serif display headings, warm paper tones, emerald accents), a marketing site, sign-in screens and a writing dashboard with a document editor, in light and dark mode.

Made by [Dev Neon](https://devsneon.com).

## What's included

**Marketing site**
- Landing page: split hero with a live-looking editor mock and an inline AI suggestion, stats band, bento feature grid, alternating use-case rows (blog and SEO, email, ads and social), featured testimonial, pricing, FAQ and call to action
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Overview: template quick starts, KPI cards (words generated, documents published, voice match), an interactive words-per-month chart, content mix and team activity
- Documents: searchable document library with format filters
- Document editor: formatting toolbar, article view with highlighted passages, an AI suggestions panel (accept or dismiss, live voice-match score), SEO score and an "Ask Quill" prompt box
- Team: searchable, filterable member table with roles and usage
- Billing: current plan, word and feature usage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change one CSS variable to rebrand everything
- Serif display font (Instrument Serif) loaded with `next/font`, no layout shift
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page; document pages are statically generated
- Accessible markup: labels, focus rings, ARIA states and keyboard support
- No UI library lock-in: the only dependencies are `lucide-react`, `clsx` and `tailwind-merge`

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
| Product name, tagline, links, pricing plans, FAQ | `src/config/site.ts` |
| Brand colors, light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Display font | `src/app/layout.tsx` (`Instrument_Serif`) and `--font-serif` in `globals.css` |
| Logo | `src/components/logo.tsx` |
| Landing page sections and hero editor mock | `src/app/(marketing)/page.tsx` |
| Dashboard demo data, documents and AI suggestions | `src/lib/data.ts` |
| Document editor and suggestions panel | `src/app/dashboard/documents/[id]/document-editor.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover` and `--brand-soft` in `src/app/globals.css`. Buttons, links, badges, focus rings and the chart all update.

### Changing the display font

Swap `Instrument_Serif` in `src/app/layout.tsx` for any other `next/font/google` font (for example `Fraunces`) and keep the `--font-instrument-serif` variable name, or rename it in `globals.css`.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/
│   │   ├── documents/    Document library and [id] editor view
│   │   ├── team/         Team members
│   │   ├── billing/      Plan, usage and invoices
│   │   └── settings/     Profile and notifications
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ
│   ├── dashboard/        Sidebar shell, page header, area chart
│   ├── auth-form.tsx
│   ├── logo.tsx
│   └── theme-toggle.tsx
├── config/site.ts        Site-wide settings
└── lib/                  Utilities and demo data
```

## Connecting a backend

The template ships with working UI and demo data, so you can plug in the services you prefer:

- **AI:** send the prompt and document text from `handleAsk` in `document-editor.tsx` to your model provider (OpenAI, Anthropic, etc.) through a server action or route handler, and generate suggestions the same way.
- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Payments:** wire the pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
