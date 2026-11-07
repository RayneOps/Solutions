# RayneOps Solutions website

The commercial website for **RayneOps AI Automation Services**, served at **https://solutions.rayneops.dev**.

This repository is the website only. It presents the six AI automation service categories, explains how projects run, hosts future demonstration videos and collects project enquiries. It does not contain, run or simulate any automation system.

**Out of scope by design:** no database, no Supabase, no authentication, no admin dashboard, no payments, no public AI inference, no chatbot, no analytics, no cookies.

## Stack

Next.js 16.4 (App Router) · React 19.3 · TypeScript 5.9 · Tailwind CSS 4.3 · zod 4 · Brevo transactional email API · Upstash Redis for rate limiting (required in production). Versions match the corporate website (`RayneOps-Web`).

> Next.js 16 has breaking changes from earlier versions. The version-matched docs are in `node_modules/next/dist/docs/`. Read them before changing framework-level code.

## Commands

```bash
npm install
cp .env.example .env.local   # leave Brevo blank locally: no real email is sent
npm run dev                  # http://localhost:3000

npm run typecheck            # tsc --noEmit
npm run lint                 # eslint
npm test                     # vitest unit and component tests (network blocked)
npm run build                # production build
npm run test:e2e             # builds with the production origin, starts on :3300, runs Playwright
npm run verify               # all of the above in order
```

E2E tests need Playwright's Chromium (`npx playwright install chromium`).

## Routes

| Route | Purpose |
|---|---|
| `/` | Homepage: positioning, problems, six services, example workflows, human oversight, delivery approach, demonstrations, FAQ, CTA |
| `/solutions` | Structured overview of all six categories |
| `/solutions/[slug]` | Six statically generated service pages (slugs match rayneops.dev) |
| `/how-we-work` | Six delivery stages with what you provide and receive |
| `/demonstrations` | Scalable demonstration showcase |
| `/about` | Relationship between RayneOps Solutions and RayneOps |
| `/contact` | Project enquiry form. `?service=<slug>` or `?service=not-sure` preselects the category |
| `/privacy`, `/terms`, `/cookies` | This site's own Privacy Policy, Terms of Use and Cookie Policy. Approved and published (see `LEGAL_UPDATES.md`) |
| `/enquiry-data` | Short summary of enquiry-form data handling, linking to the Privacy Policy |
| `POST /api/enquiry` | Server-side enquiry handler |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/solutions/[slug]/opengraph-image` | SEO |

## Where things live

| Path | What it holds |
|---|---|
| `src/lib/data/services.ts` | All six services: problem, audience, scope, workflow, integrations, safeguards, considerations, sector illustrations, FAQ |
| `src/lib/data/site-content.ts` | Navigation, delivery stages, homepage problems, oversight principles, general FAQ |
| `src/lib/demos/` | Demonstration content model, data and the `isWatchable` rule |
| `src/lib/enquiry/process.ts` | Enquiry pipeline (validation, anti-abuse, notification, acknowledgement) |
| `src/lib/email/` | Brevo client and the Solutions email designs |
| `src/lib/validation/enquiry.ts` | The zod schema shared by the browser and the server |
| `src/components/diagrams/` | Workflow diagram and hero diagram |

## Content rules

- The six categories and their names are owner-approved. Change them only with approval.
- Workflows and sector examples (real estate, hospitality, professional services) are **illustrative**, and labelled that way. They are not delivered client projects.
- No fixed prices, guaranteed savings, delivery dates, client logos, testimonials, case studies or performance metrics. `src/lib/data/content.test.ts` checks for common forms of these claims.

## Adding a demonstration

Demonstrations are static, code-managed entries in `src/lib/demos/demonstrations.ts`. A **Watch demo** control renders only when `isWatchable()` is true: status `available`, a structurally valid video reference, **and** a `verifiedAt` date. An entry marked `available` without those is shown as "In preparation".

1. Record the demonstration against a working system with sample data. Add captions.
2. Upload it to YouTube (unlisted or public). Copy the video id; `youtubeIdFromUrl()` in `src/lib/demos/video.ts` extracts it from any YouTube URL.
3. Update the entry:
   ```ts
   status: "available",
   verifiedAt: "2026-12-01",            // the date you confirmed the recording
   video: { provider: "youtube", videoId: "XXXXXXXXXXX", title: "…", durationLabel: "3 min" },
   technologies: ["…what was actually used…"],
   thumbnail: { src: "/media/demos/enquiry-triage.jpg", alt: "…" }, // optional, local file under public/
   ```
4. Update the "publishes no demonstration until one is genuinely verified" assertion in `src/lib/demos/demos.test.ts` and the E2E checks in `e2e/links-and-demos.spec.ts`, which currently assert that none exist.
5. Run `npm run verify`.

Vimeo (`provider: "vimeo"`, embedded with `dnt=1`) and self-hosted files (`provider: "file"`, MP4/WebM under `public/` with at least one WebVTT caption track) are also supported. YouTube embeds use `youtube-nocookie.com` and load only after the visitor presses Watch demo. Nothing autoplays.

## Security notes

- Enquiries are validated with the same schema on the client and the server. The server is authoritative.
- Anti-abuse: JSON-only, 16 KB body cap, same-origin check, honeypot field, minimum completion time (3 s), 5 requests per 10 minutes per IP, duplicate detection over 2 minutes, and at most one acknowledgement per recipient per 10 minutes.
- Rate-limit state lives in Upstash under `rayneops:solutions:`, keyed by HMACs (`RATE_LIMIT_HMAC_SECRET`), never raw IPs or text. In production, if Upstash or the secret is unavailable, the endpoint answers 503 with the direct email and sends nothing (see `ENVIRONMENT.md`).
- Header injection: control characters are stripped from single-line fields and from the email subject. All values are HTML-escaped in email bodies.
- The acknowledgement email never echoes free text from the form (not even the name in the To header), and its Reply-To is the enquiry inbox, so the form cannot be used to send arbitrary content to third parties.
- Logs contain outcome codes only, never submitted content.
- Headers: CSP (frames limited to youtube-nocookie.com and player.vimeo.com, `frame-ancestors 'none'`, `form-action 'self'`), `X-Frame-Options: DENY`, HSTS, `nosniff`, a strict referrer policy and a restrictive permissions policy. Scripts are not nonce-restricted, because Next.js emits inline bootstrap scripts.

See `ENVIRONMENT.md`, `DEPLOYMENT.md` and `LEGAL_UPDATES.md`.
