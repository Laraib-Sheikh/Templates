# Ledgerly — Invoicing & Expense Tracking SaaS Template

A finance SaaS template for freelancers and small businesses, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
It includes a marketing site, sign-in screens and an app dashboard with invoices, expenses, clients and cash-flow reporting, in light and dark mode.

## What's included

**Marketing site**
- Landing page: split hero with an HTML invoice document mock, trust strip, alternating feature rows (invoicing, receipt scanning, profit reports), stats band, result-focused testimonials, pricing, FAQ and a call to action
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Overview: finance KPIs (revenue, outstanding, expenses, net profit), an interactive income-vs-expenses chart (mouse and keyboard), top expense categories, invoices awaiting payment and recent activity
- Invoices: Paid / Pending / Overdue totals, filter tabs with counts, search, status badges and a running total for the visible rows
- Expenses: category breakdown with horizontal bars and budget markers, monthly stats, a missing-receipts callout and a list of recent expenses
- Clients: searchable client list with lifetime billed and outstanding balances
- Billing: current plan, usage meters, payment method and subscription receipts
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Clean finance look: tabular numbers everywhere so figures line up in columns
- Light and dark mode with no flash on load
- Design tokens: change a few CSS variables to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states and keyboard support
- Charts and mocks in plain SVG/HTML — no image assets, no chart library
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
| Brand colors (deep teal + warm accent), light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Font (Inter) | `src/app/layout.tsx` |
| Logo | `src/components/logo.tsx` |
| Landing page sections and hero invoice mock | `src/app/(marketing)/page.tsx` |
| KPIs, cash flow, invoices, expenses, budgets and clients | `src/lib/data.ts` |
| Expense category colors | `categoryColors` in `src/lib/data.ts` |
| Currency and date formatting | `formatCurrency`, `formatMoney` and `formatDate` in `src/lib/utils.ts` |
| Dashboard navigation | `src/components/dashboard/sidebar.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover`, `--brand-soft`, `--accent` and `--accent-soft` in `src/app/globals.css`. Buttons, links, badges, focus rings and the charts all update.

### Changing the currency

All amounts are formatted in `src/lib/utils.ts`. Change `currency: "USD"` (and the locale) in `formatCurrency` and `formatMoney`.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/        Overview, invoices, expenses, clients, billing, settings
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ
│   ├── dashboard/        Sidebar shell, page header, cash-flow chart
│   ├── auth-form.tsx
│   ├── logo.tsx
│   └── theme-toggle.tsx
├── config/site.ts        Site-wide settings
└── lib/                  Utilities, formatters and demo data
```

## Connecting a backend

The template ships with working UI and demo data, so you can plug in the services you prefer:

- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Client payments:** connect invoice payment links to Stripe, Paddle or your payment provider.
- **Subscription billing:** wire the pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
