# TaskFlow — Project Management SaaS Template

A project management template for remote teams, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
It includes a marketing site, sign-in screens and an app dashboard with projects, an interactive kanban board and team views, in light and dark mode.

## What's included

**Marketing site**
- Landing page: split hero with a live kanban board mock, stats band, bento feature grid, “follow the sun” handoff timeline, featured testimonials, pricing, FAQ and a call to action
- Pricing page with a monthly/yearly toggle, per-member prices and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Overview: team KPIs, a created-vs-completed throughput chart, workload per teammate, tasks due soon and recent activity
- Projects: project cards with status badges, progress bars, due dates and member avatars
- Board: an interactive kanban (To do, In progress, Review, Done). Move a task to the previous or next column with buttons — fully keyboard accessible, with focus kept on the card and moves announced to screen readers
- Team: searchable member list with roles, locations, time zones and presence filters
- Billing: current plan, seat and storage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change a few CSS variables to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states and keyboard support
- Charts and mocks in plain HTML/CSS — no image assets, no chart library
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
| Brand colors (violet + pink accent), light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Font (Plus Jakarta Sans) | `src/app/layout.tsx` |
| Logo | `src/components/logo.tsx` |
| Landing page sections and hero board mock | `src/app/(marketing)/page.tsx` |
| Projects, tasks, team members and KPIs | `src/lib/data.ts` |
| Kanban columns | `columns` in `src/lib/data.ts` |
| Dashboard navigation | `src/components/dashboard/sidebar.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover`, `--brand-soft` and `--accent` in `src/app/globals.css`. Buttons, links, badges, focus rings, progress bars and the charts all update.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/        Overview, projects, board, team, billing, settings
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ
│   ├── dashboard/        Sidebar shell, page header, throughput chart, avatar stack
│   ├── auth-form.tsx
│   ├── logo.tsx
│   └── theme-toggle.tsx
├── config/site.ts        Site-wide settings
└── lib/                  Utilities and demo data
```

## Connecting a backend

The template ships with working UI and demo data, so you can plug in the services you prefer:

- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Board moves:** persist task moves in the `move` function of `src/app/dashboard/board/kanban-board.tsx` (for example with a server action).
- **Payments:** wire the pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
