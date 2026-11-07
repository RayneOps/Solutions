# Environment variables

This page lists every variable the code reads. `.env.example` lists the same names with blank values and is the only `.env*` file Git tracks.

- **Production values** go in **Vercel → Project → Settings → Environment Variables**. Never commit real values.
- **Only `NEXT_PUBLIC_SITE_URL` reaches the browser**, and it is not secret.
- **Every other variable is server-only.** Never give a secret a `NEXT_PUBLIC_` prefix.

## Required in Production

| Variable | Value | Read by | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://solutions.rayneops.dev` | `src/lib/config/site.ts` | Origin for canonical URLs, Open Graph, the sitemap and robots. It is applied at build time. A production build with a localhost origin logs a `[site-url]` warning. |
| `BREVO_API_KEY` | The existing RayneOps Brevo API key | `src/lib/email/transactional.ts` | Secret. Sent only in the `api-key` header to `api.brevo.com/v3/smtp/email`. |
| `BREVO_SENDER_EMAIL` | The same verified sender as the other RayneOps sites | same | Sender address. It must be verified in Brevo. |
| `UPSTASH_REDIS_REST_URL` | REST URL of the shared RayneOps Upstash database | `src/lib/rate-limit.ts` | Distributed rate limiting and duplicate detection. |
| `UPSTASH_REDIS_REST_TOKEN` | The matching REST token (standard token, not read-only) | same | Secret. |
| `RATE_LIMIT_HMAC_SECRET` | A random value of at least 32 characters, unique to this site | same | Secret. It keys the HMAC that replaces IP addresses, email addresses and submission fingerprints before anything is stored. |

Generate the HMAC secret once:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Use a different value from any other site. Rotating it is safe: existing rate-limit records simply stop matching, and they expire within 21 minutes anyway.

## Optional

| Variable | Default | Purpose |
|---|---|---|
| `ENQUIRY_RECIPIENT` | `rayneops.hq@gmail.com` | The monitored inbox. It receives the notification, and it is the Reply-To on the acknowledgement. |
| `BREVO_SENDER_NAME` | `RayneOps Solutions` | Display name on both emails. |
| `GOOGLE_SITE_VERIFICATION` | — | Search Console HTML-tag token, emitted in the head. |
| `RATE_LIMIT_MEMORY_FALLBACK` | — | `allow` or `deny`. See "Abuse protection" below. **Never set it in Vercel.** |

## Abuse protection: production failure behaviour

`src/lib/rate-limit.ts` runs in one of two modes.

| Mode | When | Without Upstash, or when Upstash errors or times out |
|---|---|---|
| **Strict** | `NODE_ENV=production` (every Vercel build, and `next start`). **Always** on Vercel Production (`VERCEL_ENV=production`), whatever `RATE_LIMIT_MEMORY_FALLBACK` says. | The enquiry endpoint answers **503** `service_unavailable`, with `Retry-After: 300` and the direct email address. **No email is sent.** The log shows one line: `[enquiry] unavailable:abuse-protection:<reason>`. |
| **Memory fallback** | `next dev`, Vitest, or `RATE_LIMIT_MEMORY_FALLBACK=allow` outside Vercel Production (used by Playwright). | A per-instance in-memory store is used. It still holds only HMACs and prunes expired records. |

The `<reason>` in the log line is one of the following:
- `not-configured`: the Upstash URL or token is missing.
- `secret-missing`: `RATE_LIMIT_HMAC_SECRET` is missing or shorter than 32 characters.
- `redis-error`: the request to Upstash failed.
- `redis-timeout`: Upstash did not answer within 3 seconds.

The acknowledgement limiter is the exception. If it is unavailable after the notification was delivered, only the acknowledgement is skipped. The visitor still sees success, because the enquiry did arrive.

### Redis keys and lifetimes

Every key starts with `rayneops:solutions:`, so this site can share one Upstash database with the other RayneOps sites. The GTM site uses its own prefix.

| Key | Holds | Limit | Expires |
|---|---|---|---|
| `rayneops:solutions:ratelimit:enquiry:<hmac>` (and its sliding-window keys) | HMAC of the client IP | 5 requests per 10 minutes | Within 21 minutes: Upstash's sliding window sets twice the window plus 1 s |
| `rayneops:solutions:ratelimit:acknowledgement:<hmac>` | HMAC of the recipient email address | 1 acknowledgement per 10 minutes | Within 21 minutes |
| `rayneops:solutions:dedupe:<hmac>` | HMAC of email, service and description. The stored value is `1`. | Identical submission refused for 2 minutes | 2 minutes. Deleted at once if delivery failed. |

Redis never receives:
- a raw IP address
- an email address
- enquiry text

Ratelimit analytics and Upstash telemetry are both off. HMACs are pseudonymous, not anonymous, and the Privacy Policy treats them as personal information.

## Not used (deliberately)

- **Brevo newsletter variables:** `BREVO_NEWSLETTER_LIST_ID` and `BREVO_DOUBLE_OPTIN_TEMPLATE_ID`. This site has no newsletter form.
- **Brevo template IDs:** both email designs are defined in code (`src/lib/email/solutions-templates.ts`).
- **No database, auth, analytics or payment variables.**

## Development and tests

- Keep `BREVO_API_KEY` blank in `.env.local`, so local development never sends real email.
- Unit tests (`vitest.setup.ts`) blank every Brevo, Upstash and rate-limit variable. They also replace `fetch` with a function that throws. The Upstash path is tested against recording fakes (`src/lib/rate-limit.upstash.test.ts`).
- E2E tests (`playwright.config.ts`) start `next start` with these settings:
  - Brevo and Upstash forced empty
  - `RATE_LIMIT_MEMORY_FALLBACK=allow`
  - `VERCEL_ENV` empty

  Successful submissions are verified by intercepting `/api/enquiry` in the browser. Two test-only variables are available:
  - `E2E_PORT` (default 3300) changes the port.
  - `E2E_SKIP_BUILD=1` reuses an existing build, which must have been built with the production `NEXT_PUBLIC_SITE_URL`.

## Vercel scopes

| Variable | Production | Preview | Development (`vercel env pull`) |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://solutions.rayneops.dev` | the same value (Preview canonicals then point to production) | `http://localhost:3000` |
| `BREVO_API_KEY`, `BREVO_SENDER_EMAIL` | set | **leave unset** (see below) | leave unset |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | set | unset, unless you want working Preview forms | unset |
| `RATE_LIMIT_HMAC_SECRET` | set | a different value, if Upstash is set for Preview | unset |
| `ENQUIRY_RECIPIENT`, `BREVO_SENDER_NAME` | optional | optional | optional |
| `RATE_LIMIT_MEMORY_FALLBACK` | **never** | **never** | not needed |

With Brevo unset, Preview forms answer 503 with the direct email, and nothing is sent.

Vercel adds `X-Robots-Tag: noindex` to Preview deployments, so they are not indexed.
