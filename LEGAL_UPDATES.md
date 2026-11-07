# Legal documents: status and maintenance

**Status: approved by the owner and published.** `LEGAL_DRAFT = false`, last updated 7 November 2026.

This site has its own legal pages, linked from its own footer. It does not link to the corporate legal documents on rayneops.dev.

| Route | Document | Source |
|---|---|---|
| `/privacy` | Privacy Policy | `src/app/privacy/page.tsx` |
| `/terms` | Terms of Use | `src/app/terms/page.tsx` |
| `/cookies` | Cookie Policy | `src/app/cookies/page.tsx` |
| `/enquiry-data` | Enquiry data notice (a short summary of the Privacy Policy) | `src/app/enquiry-data/page.tsx` |

Shared facts live in `src/lib/legal/legal-config.ts`: the operator name, contact address, providers, time windows, the "last updated" date and the draft flag.

## Operator identity

RayneOps is an **unregistered business brand operating in Nigeria**. The documents name the operator only as "RayneOps". They do not claim:
- CAC registration
- incorporation or a separate legal personality
- a registered address

A unit test enforces this.

## Factual amendments made at publication (7 November 2026)

The production hardening changed how the form works, so these statements were updated to stay accurate. **Owner: please confirm these sentences.**

| Where | Before | Now |
|---|---|---|
| Privacy §2, Cookies "Security processing", Enquiry data "Spam protection" | The IP address and one-way hashes are held | **Keyed** one-way hashes (HMAC) of the IP address, email address and enquiry are held. The raw IP address is never stored. |
| Privacy §5 | Acknowledgement limit "in 10 minutes" (no number) | "at most one acknowledgement email in any 10 minutes" |
| Privacy §5 | Held in Upstash "when it is configured, and otherwise in our server's memory" | Held in Upstash. If the protections are unavailable, the form pauses and asks the visitor to email directly. |
| Privacy §5 | — | Hashes can still relate to a person, so they are treated as personal information. They are not called anonymous. |
| Privacy §4 | — | Replies to the acknowledgement come to the same RayneOps enquiry inbox. The acknowledgement now has its Reply-To set to the inbox. |
| Service providers, Upstash row | "Your IP address and one-way hashes…", marked conditional | "Keyed one-way hashes… Never your IP address itself, and no enquiry text." No longer conditional, because Upstash is required in production. |

## Statements tied to code

The documents describe what the code does. If any of these files change, update the documents in the same change:

| Statement | Code |
|---|---|
| Fields collected, anti-spam fields | `src/lib/validation/enquiry.ts`. `legal-pages.test.tsx` fails if a field is undocumented. |
| Notification to the Gmail inbox via Brevo, with Reply-To the visitor | `src/lib/enquiry/process.ts`, `src/lib/email/` |
| One acknowledgement, with no free text and no display name, and Reply-To the inbox | same |
| No Brevo contact | same |
| No database. Logs hold outcome codes only. | `src/lib/enquiry/process.ts`, `src/app/api/enquiry/route.ts` |
| Keyed hashes only, 5 per 10 minutes per IP, 1 acknowledgement per 10 minutes, a 2-minute duplicate window, deleted within 21 minutes | `src/lib/rate-limit.ts`. Upstash sliding-window keys expire after twice the window plus 1 s. |
| The form pauses (503) when abuse protection is unavailable | `src/lib/rate-limit.ts`, `src/app/api/enquiry/route.ts` |
| No cookies, no browser storage, no third-party requests | `e2e/quality.spec.ts`, `e2e/legal.spec.ts` |
| Self-hosted fonts | `next/font` in `src/app/layout.tsx` |
| Video embeds only after "Watch demo" (none published yet) | `src/components/demos/video-player.tsx`, `src/lib/demos/video.ts` |

## Points for the owner (not blockers to publication)

1. **Identifying the operator (NDPA 2023).**
   - **The issue:** Nigerian data-protection rules expect a privacy notice to identify the data controller and give its contact details. For an unregistered brand, the legal controller is the individual who operates it.
   - **What to decide:** whether to name that person, and if so, which postal or contact details to add.
   - **Status:** nothing personal has been published or invented.
2. **Brevo open and click tracking.** The policies do not mention it. Turn it off for transactional email (Brevo → Transactional → Settings), or amend the Privacy Policy before turning it on.
3. **Gmail account type.**
   - **The issue:** if the enquiry inbox is a consumer Gmail account rather than Google Workspace, Google may not act as a processor under a data processing agreement.
   - **Consider:** a business mailbox.
4. **Upstash region.** Note the region of the shared database when you create it. The transfers section covers any region in general terms.
5. **Corporate policies.** Optionally, add a line to rayneops.dev's policies saying that solutions.rayneops.dev has its own.

When a document's substance changes, update the text, change `LEGAL_LAST_UPDATED`, and keep `LEGAL_DRAFT` set to `false`.

## Before enabling demonstration videos

The Privacy and Cookie Policies say they will be updated before any video embed is enabled. When the first demonstration is published:

- describe the provider and what it may store once a video plays: YouTube via youtube-nocookie.com, or Vimeo with `dnt=1`
- add the provider to `PROCESSORS` in `legal-config.ts`
- update the "Demonstration videos" section of `/cookies`
- update the "pages load nothing from third-party origins" check in `e2e/legal.spec.ts`. Thumbnails from `i.ytimg.com` would count as third-party requests.
