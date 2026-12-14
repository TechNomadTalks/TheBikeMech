# The Bike Mech

Professional bicycle repair and maintenance services on the South Coast of KwaZulu-Natal, South Africa.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS
- **Framer Motion** - Animations
- **Sanity CMS** - Content management
- **Lucide React** - Icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `NEXT_PUBLIC_SITE_URL` - Canonical public site URL (defaults to `https://thebikemech.co.za`)
- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Sanity dataset (production/dev)
- `SMTP_HOST` - SMTP server hostname
- `SMTP_PORT` - SMTP port (`587` or `465`)
- `SMTP_USER` - SMTP username
- `SMTP_PASSWORD` - SMTP password
- `SMTP_FROM` - Sender and booking notification address
- Sanity API tokens for write access (Studio only)

The contact API uses one shared Zod schema for browser and server validation. It rejects
unknown origins, malformed submissions, honeypot submissions, and missing SMTP
configuration with explicit HTTP responses. HTML email fields are escaped and plain-text
alternatives are included.

## Bike listings

Current used-bike inventory is loaded from Sanity documents of type `bikeListing`. The
workshop's CMS schema includes title, price, category, description, year, featured/sold
status, and an image. Sold listings are excluded automatically. When no listings exist,
the page provides a clear BikeHub and booking call to action.

## Deployment

- Set `NEXT_PUBLIC_SITE_URL=https://thebikemech.co.za` in the production environment.
- The contact endpoint accepts same-origin requests plus configured local origins for development.
- Configure all `SMTP_*` variables before deploying booking submissions.
- `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` must point to the production
  Sanity project. Publishing `bikeListing`, `service`, `galleryImage`, `event`, and
  `siteSettings` documents controls public content.
- The production sitemap is served from `/sitemap.xml`; `public/robots.txt` declares it.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before deployment. Builds use
  webpack with one worker to avoid memory pressure in constrained hosting environments.
- Homepage and route headings use visible-first motion settings so workshop copy remains
  readable even before client hydration. The services page keeps a concise core service menu
  available if the Sanity CDN is temporarily unreachable.

## Features

- **Services** - Full service menu with pricing
- **Bike Sales** - Listings for pre-owned bikes
- **Gallery** - Photo gallery with categories
- **Blog** - News and tips
- **Events** - Calendar with upcoming cycling events
- **FAQ** - Frequently asked questions
- **About** - Company information and team
- **Contact** - Contact form with email notifications
- **WhatsApp Integration** - Quick chat button
- **Search** - Global search across services, bikes, blog, FAQ
- **Testimonials** - Customer reviews carousel
- **Back to Top** - Smooth scroll button

## License

Private - All rights reserved

## Live Site

[https://the-bike-mech.vercel.app](https://the-bike-mech.vercel.app)
