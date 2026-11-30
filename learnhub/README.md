# LearnHub — Online Course Platform Template

A template for creators who sell online courses: a marketing site with a course catalog, sign-in screens and a creator dashboard for courses, students and sales.
Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**, with an indigo and amber palette, serif display headings, and light and dark mode throughout.

## What's included

**Marketing site**
- Landing page: dark hero with a course player mock, proof numbers, bento feature grid with HTML mocks (course builder, checkout, quizzes, drop-off analytics), **filterable course catalog preview**, how-it-works timeline, creator stories with outcome metrics, pricing, FAQ and a call to action
- Course covers drawn with CSS gradients, so there are no image files to replace
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**Creator dashboard**
- Responsive sidebar with a mobile drawer
- Overview: KPI cards, course revenue chart, sales channels, top courses and recent activity
- **Courses**: course cards with gradient covers, students, revenue, lessons, rating and a published/draft badge
- **Students**: searchable table filtered by course and progress stage, with progress bars and completion badges
- Billing: current plan, usage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change a few CSS variables to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states, progress bars and keyboard support
- Responsive down to 375px wide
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
| Brand, accent and hero colors, light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Fonts (DM Sans body, Fraunces headings) | `src/app/layout.tsx` |
| Logo | `src/components/logo.tsx` |
| Landing page sections | `src/app/(marketing)/page.tsx` |
| Course catalog on the landing page | `catalog` in `src/lib/data.ts`, UI in `src/components/marketing/course-catalog.tsx` |
| Course cover style | `src/components/course-cover.tsx` (each course's `cover` is any CSS background) |
| Courses, students and other demo data | `src/lib/data.ts` |
| Dashboard navigation | `src/components/dashboard/sidebar.tsx` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand colors

Edit `--brand`, `--brand-hover` and `--brand-soft` for the primary color, `--accent*` for the amber highlight, and `--hero` for the dark hero band in `src/app/globals.css`. Buttons, links, badges, focus rings, progress bars and the chart all update.

### Using real course images

Course covers use CSS gradients. To use images instead, add an image URL to each course and render it with `next/image` inside `CourseCover`.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/        Overview, courses, students, billing, settings
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ, course catalog
│   ├── dashboard/        Sidebar shell, page header, revenue chart
│   ├── course-cover.tsx  Gradient course cover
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
- **Video:** host lessons with Mux, Cloudflare Stream or Bunny Stream.
- **Payments:** wire checkout, pricing buttons and the billing page to Stripe, Paddle or Lemon Squeezy.
- **Email:** send enrollment and certificate emails with Resend or Postmark.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
