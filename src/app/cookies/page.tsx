import type { Metadata } from "next";

import { LegalDocument, List, Strong, TextLink, type LegalSection } from "@/components/legal/legal-document";
import { LEGAL_CONTACT_EMAIL, LEGAL_SITE, RATE_LIMIT_RECORD_MAX_MINUTES } from "@/lib/legal/legal-config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "solutions.rayneops.dev sets no cookies and uses no analytics or advertising identifiers. How security processing and future video embeds work.",
  path: "/cookies",
});

// Audit basis (keep true): no cookies are set (e2e/quality.spec.ts "no cookies are set"), no localStorage or
// sessionStorage is written (e2e/legal.spec.ts), fonts are self-hosted via next/font, no analytics or tag
// scripts are loaded, and CSP connect-src is 'self' only (next.config.ts).

const sections: LegalSection[] = [
  {
    id: "summary",
    title: "Summary",
    body: (
      <>
        <p>
          <Strong>{LEGAL_SITE} sets no cookies.</Strong> It does not use analytics, advertising, social media or tracking tools, and it
          does not store identifiers in your browser through local storage or similar technologies.
        </p>
        <p>Because nothing on this website requires consent to store information on your device, it does not show a cookie banner.</p>
      </>
    ),
  },
  {
    id: "what-cookies-are",
    title: "What cookies and similar technologies are",
    body: (
      <p>
        Cookies are small text files a website asks your browser to keep, so it can recognize your browser later. Similar technologies,
        such as local storage, session storage and tracking pixels, can be used in the same way. Some are strictly necessary for a website
        to work, while others are used for analytics or advertising and usually need your consent.
      </p>
    ),
  },
  {
    id: "what-we-use",
    title: "What this website uses",
    body: (
      <>
        <p>None of the following are used on this website:</p>
        <List>
          <li>first-party cookies, including session or preference cookies</li>
          <li>third-party cookies</li>
          <li>analytics or performance measurement tools</li>
          <li>advertising, retargeting or social media pixels</li>
          <li>local storage, session storage or other browser storage used to identify you</li>
        </List>
        <p>
          The website&rsquo;s fonts are served from our own hosting, so pages do not load content from font or other third-party providers
          when you visit. The website has no accounts and no sign-in, so it has no need to remember you between visits.
        </p>
      </>
    ),
  },
  {
    id: "server-side-security",
    title: "Security processing is not a cookie",
    body: (
      <>
        <p>
          When you send the enquiry form, our server briefly uses your IP address, email address and enquiry to compute keyed one-way
          hashes, which limit repeated submissions and block spam. These records are held on our side, not in your browser, and are deleted
          automatically within {RATE_LIMIT_RECORD_MAX_MINUTES} minutes. Our hosting provider also processes standard request information to
          serve each page.
        </p>
        <p>
          This processing does not place anything on your device and is not used to recognize you across visits. It is described in full
          in the <TextLink href="/privacy#security-processing">Privacy Policy</TextLink>.
        </p>
      </>
    ),
  },
  {
    id: "video-embeds",
    title: "Demonstration videos",
    body: (
      <>
        <p>
          No demonstration videos are published yet, so no video player is loaded anywhere on this website.
        </p>
        <p>When demonstrations are published:</p>
        <List>
          <li>
            the video player will load from its provider, such as YouTube&rsquo;s privacy-enhanced domain (youtube-nocookie.com) or Vimeo
            with its &ldquo;do not track&rdquo; setting, <Strong>only after you choose to play a video</Strong>
          </li>
          <li>until you do, the page shows only a play control, and nothing is requested from the video provider</li>
          <li>
            once you start a video, the provider may store information on your device and process viewing data under its own policies
          </li>
        </List>
        <p>We will update this policy before any video, or any other third-party embed, is enabled on this website.</p>
      </>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        This website links to the corporate RayneOps website, rayneops.dev. If you follow those links, that website&rsquo;s own cookie
        policy applies there.
      </p>
    ),
  },
  {
    id: "your-controls",
    title: "Controlling cookies in your browser",
    body: (
      <p>
        You can block or delete cookies and site data at any time in your browser&rsquo;s settings. Doing so will not affect how this website
        works, because it does not rely on them.
      </p>
    ),
  },
  {
    id: "changes-and-contact",
    title: "Changes and contact",
    body: (
      <p>
        If we ever introduce cookies or similar technologies, we will update this policy first and, where consent is required, ask for it
        before anything is stored. Questions can be sent to <TextLink href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</TextLink>.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalDocument
      title="Cookie Policy"
      path="/cookies"
      intro={<p>This policy explains which cookies and similar technologies this website uses. The short answer is none.</p>}
      sections={sections}
    />
  );
}
