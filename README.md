# The Bike Mech

The Bike Mech provides bicycle servicing, repairs, event support and pre-owned bike sales in Umtentweni on the KwaZulu-Natal South Coast. The workshop serves local road, mountain and e-bike riders, with mechanical support at selected cycling events.

**Live website:** [thebikemech.co.za](https://thebikemech.co.za)

The public website uses a consistent icon system across its service, contact and event pages.

## Technology

- Next.js
- React
- Tailwind CSS
- Sanity CMS

## Local setup

```bash
npm install
npm run dev
npm run build
```

Run `npm run lint` to check the source before deployment.

## Environment variables

Configure the following names in the deployment environment:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM`
- `FACEBOOK_APP_ID`
- `FACEBOOK_APP_SECRET`
- `FACEBOOK_PAGE_ID`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_REVALIDATE_SECRET`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

Use `.env.example` as the local configuration reference. Keep deployment-specific values outside source control.

## Content publishing

Sanity Studio is available at `/studio`. Bike listings, events, gallery photos, services and FAQs can be published in Sanity and appear on the corresponding public pages. Set `SANITY_REVALIDATE_SECRET` in both Sanity and the deployment environment and configure the Sanity webhook to call `/api/revalidate` for immediate content updates.

## Website security

The contact form validates submissions, limits repeated requests using a shared Redis-backed limiter, and protects customer and workshop email content. Configure the Upstash Redis REST URL and token for production; the form fails closed if shared rate limiting is unavailable. The reverse proxy forwards requests only to the website application and supplies the client address used by the form's request controls.

Keep deployment secrets in the hosting provider's environment settings. Do not place SMTP credentials, Sanity webhook secrets, or other private configuration in source control.
