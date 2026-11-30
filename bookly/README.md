# Bookly — Appointment Booking Template

An appointment scheduling and online booking template for service businesses: salons, barbers, spas, coaches, tutors, therapists and clinics.
Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**, with a warm coral palette and light and dark mode throughout.

## What's included

**Marketing site**
- Landing page: split hero with a live booking card mock, industries strip, alternating feature rows (booking page, SMS reminders, deposits) with HTML mocks, stats band, featured testimonials, pricing, FAQ and a call to action
- **Booking demo (`/book`)**: a working client-side booking flow. Pick a service, pick a date in a month grid, pick a time slot, enter name and email, and see a confirmation screen
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Overview: KPI cards, today's schedule, booking sources, revenue chart and recent activity
- **Calendar**: week view with appointments placed in time slots, previous/next week, staff filter, overlap handling and an appointment detail panel
- **Services**: service cards grouped by category with duration, price, deposit and bookings
- Clients: searchable, filterable table with visits, total spent and last visit
- Billing: current plan, usage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change a few CSS variables to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states and keyboard support
- Responsive down to 375px wide
- No UI library lock-in: the only dependencies are `lucide-react`, `clsx` and `tailwind-merge`

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer and a Postgres database (a free [Neon](https://neon.tech) database works well).

```bash
npm install
cp .env.example .env.local   # then set DATABASE_URL
npm run dev
```

Open http://localhost:3000. On first run the app creates its tables and seeds a demo salon with a year of bookings.
Click **Explore the demo account** on the login page, or sign up to get your own empty business.

### Deploying to Vercel

Add these in **Project → Settings → Environment Variables**, then redeploy:

- `DATABASE_URL`: your Postgres connection string
- `APP_URL`: your site URL, e.g. `https://your-app.vercel.app`

Without `DATABASE_URL` every sign-up, login and booking returns a 500 error.

### What's real

- **Auth**: email + password (scrypt hashes), database sessions in httpOnly cookies, password reset by email, rate-limited login, optional Google/GitHub sign-in, `src/proxy.ts` guarding `/dashboard`
- **Booking page** (`/book/<your-link>`): live availability, staff auto-assignment, double-booking protection, confirmation email
- **Dashboard**: stats, calendar (add, check in, complete, no-show, cancel, reschedule), services and clients CRUD, team, settings, plan limits
- **Email**: printed to the server log until you set `RESEND_API_KEY`
- **Payments** are not connected: `changePlan` in `src/app/actions/account.ts` is where Stripe would go

## Customizing

| What | Where |
| --- | --- |
| Product name, tagline, links, pricing plans, FAQ | `src/config/site.ts` |
| Brand colors, light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Font | `src/app/layout.tsx` (Plus Jakarta Sans by default) |
| Logo | `src/components/logo.tsx` |
| Landing page sections | `src/app/(marketing)/page.tsx` |
| Booking flow (steps, opening hours, availability) | `src/app/(marketing)/book/booking-widget.tsx` |
| Services, staff, appointments, clients and other demo data | `src/lib/data.ts` |
| Service colors in the calendar | `serviceColors` in `src/lib/data.ts` |
| Dashboard navigation | `src/components/dashboard/sidebar.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover`, `--brand-soft` and `--accent` in `src/app/globals.css`. Buttons, links, badges, focus rings, the calendar and the chart all update.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, booking demo (/book), pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/        Overview, calendar, services, clients, billing, settings
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ
│   ├── dashboard/        Sidebar shell, page header, revenue chart
│   ├── auth-form.tsx
│   ├── logo.tsx
│   └── theme-toggle.tsx
├── config/site.ts        Site-wide settings
└── lib/                  Utilities and demo data
```

## Connecting a backend

The template ships with working UI and demo data, so you can plug in the services you prefer:

- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Availability and bookings:** replace `isSlotTaken` and the `confirm` handler in `src/app/(marketing)/book/booking-widget.tsx` with calls to your API, and `appointmentsForWeek` in `src/app/dashboard/calendar/week-calendar.tsx` with a fetch for the visible week.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Payments and deposits:** wire the deposit step, pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Reminders:** send SMS and email reminders with Twilio, Resend or Postmark.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
