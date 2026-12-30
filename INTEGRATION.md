# RayneOps Solutions integration handover

The editable checkout is Desktop/RayneOps-preservation-1230/Solutions at 0f2f44a9c2f7e13c2d6e0b3087fa6ab6b55f5257 plus uncommitted integration work. Keep the preservation branch unchanged. The separate Desktop corporate checkout was clean at ec530a511ddc2c9713218f471224525be1a0c911.

## Working on the site

Use Node 24 and npm. Install with `npm ci --legacy-peer-deps`. Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin without a trailing slash before building. Use `npm run dev` or `npm run build` followed by `npm start`. Use the npm scripts so assembly runs before Next. Development changes in src/app and preserved sources require rerunning assembly (restart npm run dev). Do not publish the repository as a static folder.

* src/app contains corporate routes. src/components and src/lib contain the corporate system, directory, product copy and enquiry pipeline.
* scripts/assemble.mjs builds an ignored root app/ from src/app, the original cinematic projects and the public UAE pages. Each uses its own HTML root and CSS. The script prepares integrated/ modules and public/brand, public/demos and public/studio assets. Edit the sources or assembly rules, never generated output. Use a clean build workspace if removing routes.
* preserved/ remains the source archive. The AI presentation copy was adapted in src/lib/data/products.ts. Neither the duplicate marketing apps nor the standalone AI dashboards run here.
* public/previews contains local WebP captures. Capture on a local production build with `node scripts/verify-sites.mjs --capture`. The browser script uses a test-only directory fixture, disables mail and Redis and binds to loopback on port 3647.
* Use npm run typecheck, npm run lint, npm test, npm run build and npm run test:e2e. Chromium is required. A full audit is available with npm audit. Use a separate local test environment without provider credentials.

## Directory configuration

The homepage and /demonstrations read projects.json on the server on each request. For live editing without redeployments, mount a persistent editable JSON file outside the public web root and set PROJECTS_FILE to its absolute path in the running Node service. Replace that file atomically. On immutable deployments the bundled fallback requires a rebuild to change. Only trusted owners should edit the file. A JSON array can mix plain URLs with objects.

```json
[
  "https://example.org",
  {
    "url": "https://example.com/projects",
    "name": "Example studio",
    "description": "Selected studio work",
    "category": "Architecture",
    "industry": "Design",
    "image": "/previews/studio.webp",
    "featured": true
  }
]
```

These examples are documentation only. Credentials and non-HTTPS URLs are rejected. No page content is fetched or embedded. New external projects use a domain tile unless an approved local preview already exists. Add local built-ins to src/lib/projects.ts. Future application links use SOLUTION_HOTEL_RECEPTIONIST, SOLUTION_REAL_ESTATE_SALES_AGENT and SOLUTION_BUSINESS_OPERATIONS_ASSISTANT at build time. Leave them unset until launch approval.

## Route inventory

* Corporate pages at /, /solutions, /website-development, /demonstrations, /how-we-work, /about, /contact, /privacy, /terms, /cookies and /enquiry-data. Metadata includes /sitemap.xml, /robots.txt and /opengraph-image.
* Automation under /solutions/ with customer-enquiry-automation, ai-agents-task-automation, business-integrations, document-knowledge-automation, digital-workplace and custom-ai-systems.
* Application presentations under /solutions/ with hotel-receptionist, real-estate-sales-agent and business-operations-assistant.
* Premium promotion at /premium with /about, /contact, /founder, /services and /work underneath. The old /work entry redirects to /premium/work.
* ÉLAN Estates at /work/real-estate with /about, /collection, /contact and /residences/[slug].
* Atelier Nova at /work/architecture with /studio, /services, /contact, /projects and /projects/[slug].
* Maison Azure at /work/hospitality with /contact, /dining, /experiences, /gallery, /our-story, /stays and /stays/[slug].
* Standard web design promotion at /studio/index.html with /studio/privacy.html. Each demo is /studio/demos/<folder>/index.html. The folders are personal-portfolio (Tolu Martins), startup-landing (Tidewell), small-business (Ivory & Oak), agency-website (Marrow & Field), event-website (LATTICE 2027) and product-showcase (Oyela Botanics).
* Research at /uae with /research, /beta, /about, /guide and /privacy underneath. Research API status is disabled and submissions return 503. The original /admin, server APIs, migrations and provider settings remain archived in preserved/research. Review authorization, data consent, local drafts, licensing and separate secrets before any activation.

## Commercial release gates

Contact uses /contact?service=<slug> and POST /api/enquiry. Website briefs use website-development. Both promotion forms hand off via tab session storage. A visitor must review and consent in the main form. No private brief belongs in a URL. If storage is blocked, use the main form directly.

See ENVIRONMENT.md and DEPLOYMENT.md for BREVO_API_KEY, BREVO_SENDER_EMAIL, ENQUIRY_RECIPIENT, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN and RATE_LIMIT_HMAC_SECRET. Do not enable memory fallback for production. Verify sender authorization, inbox receipt, confirmation, distributed limits and privacy policy with owner approval. Never infer delivery from local tests. Check pricing, real-estate image licensing and contact details before commercial publication. No live provider or production changes are included.
