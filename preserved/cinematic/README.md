# RayneOps

A corporate website and three fictional, interactive portfolio demonstrations in one Next.js App Router application. The root uses TypeScript and Tailwind CSS on Node.js 24.

## Run from the repository root

```sh
npm ci
npm run dev
```

The default development port is 3000. Run the production checks and server with:

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Routes

| Experience | Entry | Subpages |
| --- | --- | --- |
| RayneOps | `/` | `/work`, `/services`, `/about`, `/founder`, `/contact` |
| ÉLAN Estates | `/work/real-estate` | `collection`, `residences/[slug]`, `about`, `contact` |
| ATELIER NOVA | `/work/architecture` | `projects`, `projects/[slug]`, `studio`, `services`, `contact` |
| MAISON AZURE | `/work/hospitality` | `stays`, `stays/[slug]`, `experiences`, `dining`, `gallery`, `our-story`, `contact` |

Subpages for each demo are relative to its entry route. Existing enquiry and filter query strings still work under the new prefixes. For example, `/work/real-estate/collection?location=Palm%20Jumeirah` preselects a location.

## Source layout

- `app/(flagship)/` contains the corporate routes and stylesheet. `components/` and `lib/` contain the flagship UI and content.
- Each other route group in `app/` delegates to the corresponding source under `demos/`. Separate root layouts preserve each brand’s global CSS, fonts and navigation. Navigation between root layouts loads a new document.
- `demos/` holds each demo’s page, component and data source, plus its local fonts and attribution. All three use the root dependencies and configuration.
- `public/demos/<demo>/` holds the photos and icons served by the root app.
- `public/brand/founder-portrait.webp` is the shared founder image. Replace the temporary graphic with an approved photograph and update its alt text in `components/founder-intro.tsx`. Use a portrait crop with the subject near the centre so it also works as a square thumbnail.

## Vercel

Create one Vercel project using the repository root and the **Next.js** framework preset. The root `vercel.json` uses `npm ci` and `npm run build`. Leave the output-directory override unset so Vercel can package the Next.js server and its static assets. The dynamic routes and image optimiser use the Next.js runtime.

The site can run without credentials. Set optional `SITE_URL` to the full public HTTPS origin for canonical and social metadata. When omitted, the app uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` if available and `http://localhost:3000` for local development.

## Enquiries

The corporate contact form offers a copyable brief in every environment. The copy action runs in the browser and sends nothing. The three demo forms remain simulations.

To receive corporate enquiries by email, set these server-side variables in Vercel or in an untracked `.env.local`:

| Variable | Purpose |
| --- | --- |
| `BREVO_API_KEY` | Brevo transactional email API key. Keep it on the server. |
| `BREVO_SENDER_EMAIL` | Sender email verified in Brevo. |
| `RAYNEOPS_ENQUIRY_EMAIL` | Inbox receiving website enquiries. |
| `RAYNEOPS_WHATSAPP_NUMBER` | Optional WhatsApp business number in international format, including the country code and without an extension. |
| `RAYNEOPS_BUSINESS_EMAIL` | Optional business address for the public email link. May match the enquiry inbox. |

With all delivery variables set, the form validates input on the server and requests delivery through Brevo’s transactional email endpoint. The sender stays fixed and replies go to the visitor’s validated email address. The confirmation means Brevo accepted the email for delivery. Check transactional logs and the recipient inbox to verify receipt. Provider failures or timeouts leave the form available for copying. The action does not automatically retry an unconfirmed request.

The server action uses Next.js origin checks, a honeypot field, and an in-memory limit of four attempts per client per ten minutes. Vercel’s forwarded client address identifies the client on Vercel. Other hosts and requests without a usable address share a fallback bucket. This is a per-instance limit and resets on restart. For enforcement across instances, apply a shared rate limit at the hosting edge before enabling production delivery if required.

The app has no enquiry database. To retain records beyond the recipient mailbox and provider logs, add a server-side store or CRM after validation and rate limiting in the contact action. Use an idempotency key for writes and retries, restrict access to the resulting records, and define retention and deletion before making any claim about storage. Keep the UI success message tied to the configured receiving channel.

## Official domain

When ready to connect `rayneops.dev`, add it to this Vercel project, apply the DNS records shown by Vercel, and wait for verification and HTTPS. Set `SITE_URL=https://rayneops.dev` and rebuild so canonical and social URLs use the official domain. Verify the homepage, demos and configured enquiry delivery on the new origin before retiring any existing URL.
