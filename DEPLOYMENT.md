# Deployment: RayneOps Solutions (solutions.rayneops.dev)

**Status: nothing has been committed, pushed or deployed.** Every step below needs the owner's authorization.

Git is already initialized on `main` with no commits. Do not run `git init` again.

## 1. Repository readiness

```bash
npm ci
npm run verify        # typecheck, lint, unit tests, build, E2E
git status            # .env.local, node_modules, .next, test-results, *.tsbuildinfo must NOT appear
git add .
git status            # review the staged list once more
git commit -m "Initial RayneOps Solutions website"
git remote add origin git@github.com:<owner>/<repo>.git
git push -u origin main
```

- `.gitignore` excludes `.env*` except `.env.example`, which holds names only.
- Port 3300 is often taken locally. Use `E2E_PORT=3320 npm run test:e2e`.
- On a slow machine, build first and then run `E2E_SKIP_BUILD=1 E2E_PORT=3320 npx playwright test`. The build must use `NEXT_PUBLIC_SITE_URL=https://solutions.rayneops.dev`.

## 2. Vercel project

1. **Import the repository:** Vercel → Add New → Project. Framework preset: **Next.js**. Build command: `next build` (the default). Node.js 20 or later. Root directory: the repository root.
2. **Add the environment variables** listed in `ENVIRONMENT.md`. The Production scope needs all six required values:
   - `NEXT_PUBLIC_SITE_URL=https://solutions.rayneops.dev`
   - `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`: the same key and sender as the other RayneOps sites. Do not create a new Brevo account.
   - `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: the shared RayneOps database. Upstash console → database → REST API → `.env` tab.
   - `RATE_LIMIT_HMAC_SECRET`: newly generated, unique to this site (the command is in `ENVIRONMENT.md`).
3. **Never** set `RATE_LIMIT_MEMORY_FALLBACK` in Vercel. Vercel Production ignores it anyway.
4. Mark each secret as **Sensitive** in Vercel.
5. **Deploy, then read the build log.** It must contain no `[site-url]` warning.
6. **Read the runtime log after the smoke test.** It must contain no `[enquiry] unavailable:abuse-protection:*` line.

## 3. Domain and DNS

1. Vercel project → Settings → Domains → add `solutions.rayneops.dev`.
2. Vercel then shows the exact DNS record to create. Create **that record, as Vercel shows it**, at the DNS provider for `rayneops.dev`. Do not copy a record from documentation.
3. Wait for Vercel to report the domain as valid and the certificate as issued.
4. Confirm that `https://solutions.rayneops.dev` loads and that `http://` redirects to `https://`.

## 4. Brevo (shared account)

1. Confirm the sender in `BREVO_SENDER_EMAIL` is verified, and that its domain has SPF, DKIM and DMARC set up in Brevo.
2. **Tracking:** Brevo → Transactional → Settings → turn off **open tracking** and **click tracking**, unless you decide otherwise. The transactional API has no per-message switch. The Privacy Policy does not mention open or click tracking, so turning it on requires a policy amendment first.
3. Nothing needs creating: no templates, lists or contact attributes. This site sends two transactional emails defined in code. Both are tagged `RAYNEOPS_SOLUTIONS`, plus `solutions-enquiry` or `solutions-acknowledgement`.

## 5. Production smoke test

Use an address the operator owns, which is not the enquiry inbox. Do it once, right after the first deploy.

- [ ] `/contact`: submit one real enquiry. The form shows "Enquiry sent".
- [ ] The notification arrives at `ENQUIRY_RECIPIENT`:
  - [ ] the subject starts `[RayneOps Solutions] New automation enquiry`
  - [ ] all fields are present, and HTML in a field shows as text
  - [ ] pressing Reply addresses the submitter
- [ ] The acknowledgement arrives at the test address:
  - [ ] the To line shows the address only, with no display name
  - [ ] it contains no description text
  - [ ] pressing Reply addresses `ENQUIRY_RECIPIENT`
- [ ] Submit the identical form again within 2 minutes. You get "We already received this enquiry…", and no second email arrives.
- [ ] In Brevo → Transactional → Logs, filter on the `RAYNEOPS_SOLUTIONS` tag. Exactly two messages for the first submission. Contacts contains no record for the test address.
- [ ] Upstash → Data Browser:
  - [ ] keys exist only under `rayneops:solutions:`
  - [ ] no key contains an IP address, an email address or text
  - [ ] keys disappear within 21 minutes
- [ ] Vercel → Logs: only outcome codes (`sent:notification`, `sent:acknowledgement`), and no enquiry content.
- [ ] `https://solutions.rayneops.dev/sitemap.xml` and `/robots.txt` list production URLs only.
- [ ] A page's source shows `<link rel="canonical" href="https://solutions.rayneops.dev/…">`.
- [ ] `/privacy`, `/terms`, `/cookies` and `/enquiry-data` are reachable from the footer and show no draft notice.
- [ ] An unknown path returns the 404 page.
- [ ] A link-preview tool shows the Open Graph image.
- [ ] Optional: add the property to Google Search Console and submit the sitemap.

**Failure behaviour check (optional, in Preview).** Deploy a Preview without the Upstash variables. The form then answers "temporarily unavailable" with the direct email, and nothing is sent.

## 6. Rollback

- **Code:** Vercel → Deployments → choose the last good Production deployment → **Instant Rollback**. Then revert or fix in Git before the next deploy, because the next push to `main` deploys again.
- **Configuration:**
  - Restore the previous variable values in Vercel, then **Redeploy**. Environment changes only take effect on a new deployment.
  - Rotating `RATE_LIMIT_HMAC_SECRET` or the Upstash token is safe at any time.
- **Stop email at once:** remove `BREVO_API_KEY` from Production and redeploy. The form then answers 503 with the direct address, and nothing is sent.
- **Domain:** remove `solutions.rayneops.dev` from the project, or point its DNS record elsewhere.
