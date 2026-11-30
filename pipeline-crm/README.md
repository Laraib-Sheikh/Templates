# Pipeline — Sales CRM SaaS Template

A complete website and app template for a sales CRM, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
It includes a marketing site, sign-in screens and a CRM dashboard with a drag-and-drop deal board, in light and dark mode.

Made by [Dev Neon](https://devsneon.com).

## What's included

**Marketing site**
- Landing page: split hero with a deal-board mock and quota card, stats strip, sticky feature section, step timeline, results-led testimonials, integrations grid, per-seat pricing, FAQ and call to action
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Sales overview: KPI cards (open pipeline, won this month, win rate, sales cycle), an interactive closed-won revenue chart, quota attainment by rep, today's follow-ups, lead sources and activity feed
- Deals: kanban board with Lead, Qualified, Proposal and Won stages; each column shows a deal count and total value; cards show company, value, owner initials and close date; move deals by drag and drop or with keyboard-accessible arrow buttons
- Contacts: searchable, filterable table with company, owner and last contacted date
- Billing: current plan, seat and usage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change one CSS variable to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states, live announcements and keyboard support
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
| Logo | `src/components/logo.tsx` |
| Landing page sections and hero board mock | `src/app/(marketing)/page.tsx` |
| Deal stages, deals, contacts and other demo data | `src/lib/data.ts` |
| Deal board behavior | `src/app/dashboard/deals/deal-board.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover` and `--brand-soft` in `src/app/globals.css`. Buttons, links, badges, focus rings, the deal board and the chart all update.

### Changing deal stages

Edit the `Stage` type and the `stages` array in `src/lib/data.ts`, then add a color for each stage in `stageAccent` in `deal-board.tsx`.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/
│   │   ├── deals/        Kanban deal board
│   │   ├── contacts/     Contacts table
│   │   ├── billing/      Plan, seats and invoices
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

- **Deals:** persist stage changes in `move` inside `deal-board.tsx` with a server action or API call.
- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Payments:** wire the pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
