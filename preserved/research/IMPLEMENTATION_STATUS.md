# RayneOps UAE Research Initiative — Implementation Status

_Updated 13 December 2026 · Phase: public website completion._

Next.js 16.5 (Cache Components, Turbopack) · React 19 · TypeScript strict · Tailwind 4 pipeline (design is hand-written CSS) · Supabase · NVIDIA API. No new dependencies in this phase.

## Design improvements (this phase)

- **Homepage rebuilt as seven scenes**: pinned opening that the page slides over → opportunity statement that lights word by word, with layered photography → research scene with a held image beside scrolling chapters → three distinct, stacked platform chapters (enquiry channels, lead journey, operations ledger), each labelled "Planned · under research" → three-step participation line → editorial founder spread → full-bleed closing invitation.
- Card grids removed from public pages in favour of typographic lists, hairlines and photography.
- Header hides on scroll down and returns on scroll up.
- `/research` and `/beta`: split layout, so the first question is visible on arrival; step names in the progress label.
- `/about`: rewritten as an editorial letter with chapters and numbered principles.
- `/privacy`: fuller content and a dark hero (the old page had white navigation on an ivory background).
- Guide removed from the desktop primary navigation; still in the mobile menu, footer and closing note.
- Photography is now local (`public/images`) with blur placeholders.

## Pages completed

`/` `/about` `/research` `/beta` `/privacy` `/guide` (restyled only). Admin routes and APIs are unchanged in behaviour.

## Components

- **New:** `Scene` (scroll progress → CSS variable; off under reduced motion), `Words`, `FormStage`, `app/(site)/home.css`, `lib/images.ts`.
- **Modified:** `SiteHeader`, `SiteFooter`, `PageHero`, `ParallaxImage` (static images, `preload`), `MultiStepForm` (permissions), `globals.css`, `pages.css`, `lib/site.ts`, `lib/forms/*`, `next.config.ts` (remote image allow-list removed).

## Consent separation

| Permission | Field | Required | Shown |
|---|---|---|---|
| Research participation | `consent` (research) | Yes | always |
| Beta participation | `consent` (beta) | Yes | always |
| Promotional email | `marketingConsent` | No, unticked | research: only once an email is entered |
| Publicity / recording contact | `publicityConsent` | No, unticked | same |

The participation value is stored in the `consent` column; the two optional ones are inside the `answers` JSON, so no migration change is needed. An absent or `false` value means **no**. The publicity box only permits asking; it is not permission to publish. Drafts never store any permission. The future email phase must send promotions only where `answers->>'marketingConsent' = 'true'`.

## Stitch exports: what was and was not used

`stitch_rayneops_uae_research_platform/` was used for content direction, not visual style (its card-based sans-serif system conflicts with the editorial brief). **These statements in the exports are not published, pending your confirmation:**

- "Planned platform launch — January 1, 2027"
- "Complimentary beta access" for selected agencies, January–February 2027
- Bi-weekly 20-minute feedback sessions
- Contact address `research@rayneops.com`, and LinkedIn / X links
- A founder photograph (none is in the repo)

## Remaining image replacements

All are Unsplash placeholders in `public/images`. Confirm licensing or replace with owned/commissioned work, keeping the file names (or edit `src/lib/images.ts`).

| File | Unsplash ID | Note |
|---|---|---|
| dubai-skyline-dusk.jpg | 1512453979798-5ea266f8880c | |
| sheikh-zayed-night.jpg | 1526495124232-a04e1849168c | |
| burj-khalifa-palm.jpg | 1582672060674-bc2bd808a8b5 | |
| museum-of-the-future.jpg | 1546412414-8035e1776c9a | |
| dubai-coast.jpg | 1518684079-3c830dcef090 | |
| towers-overcast.jpg | 1511818966892-d7d671e672a2 | not identified as UAE |
| glass-architecture.jpg | 1486406146926-c627a92ad1ab | not identified as UAE |
| interior.jpg | 1503174971373-b1f69850bded | not identified as UAE; currently unused |

## Remaining configuration

Environment variables (`.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` (new), `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only), `NVIDIA_API_KEY` (server only), optional `NVIDIA_MODEL`, `NVIDIA_BASE_URL`. `NEXT_PUBLIC_*` values are fixed at build time.

1. **Contact email** — set `NEXT_PUBLIC_CONTACT_EMAIL`. Until then `/privacy` says no address is published. Do this before promoting the research.
2. Supabase: create a project and run `supabase/migrations/0001_init.sql`.
3. Create an admin user in Supabase Auth, then add them to `admin_users` (SQL at the end of the migration).
4. NVIDIA key, if the guide should answer.
5. Production site URL.

## Build and test results

- `npm run build`, `eslint`, `tsc --noEmit`: clean.
- Browser checks (Chrome, scripted), all passing: every research and beta step, validation, conditional questions, back/next, permissions, error states, success state (server response stubbed), mobile menu links and Escape, route status, internal links and anchors, no horizontal overflow (390px, 1440px), no page errors, reduced motion (no pinning, all content visible), no chapter pinning on short screens.
- Admin: `/admin` redirects to login; export returns 401. Auth, allow-list, RLS and API code were not changed.
- No server secret names or key prefixes found in `.next/static`.

**Not verified:** live Supabase inserts, admin login with real data, RLS against a live project, live NVIDIA replies, Core Web Vitals (no Lighthouse or field measurement), Safari / Firefox / physical devices.

## Known limitations

- Rate limiting is in-memory, per server instance.
- Admin overview aggregates at most 20,000 recent rows.
- Analytics count only visitors who accept the banner.
- No email is sent to applicants; replies are manual.
- Privacy text is a plain-language draft, not legal advice. Have it checked against UAE data-protection requirements.

## Routes and database

Public: `/` `/about` `/research` `/beta` `/privacy` `/guide` · Admin: `/admin`, `/admin/login`, `/admin/research[/id]`, `/admin/beta[/id]` · `/sitemap.xml` `/robots.txt` `/opengraph-image` · API: `/api/research` `/api/beta` `/api/track` `/api/guide` `/api/guide/status` `/api/admin/export`.

Tables: `admin_users`, `research_submissions`, `beta_applications`, `analytics_sessions`, `analytics_events`. RLS on all, no anonymous policies; public writes go through server routes with the service-role key.

## Deployment (Vercel)

Import the repo, add the variables above, run the migration, add the first admin, deploy, then submit one test of each form and confirm it appears in `/admin`.

## Recommended next phase

1. Connect Supabase and run a real end-to-end test, then run Lighthouse on the deployed site.
2. Commission or license final photography; add a real founder portrait.
3. Decide the launch date and beta terms, then publish them (or keep them unstated).
4. Email: confirmation messages first, then consent-aware campaign tooling.
5. Campaign reporting in admin; AI guide improvements.
