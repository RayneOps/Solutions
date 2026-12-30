import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import { CONTACT_EMAIL, pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What the RayneOps research initiative collects, why, and the choices you have.",
  alternates: { canonical: "/privacy" },
  openGraph: pageOpenGraph("/privacy", "Privacy | RayneOps"),
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title={<>Your information, <em>plainly.</em></>}
        lead="What this site collects, why, and the choices you have."
        image={IMAGES.towers}
      />
      <article className="legal">
        <p className="legal-updated">Last updated: 13 December 2026</p>

        <h2>Who is collecting it</h2>
        <p>RayneOps is an independent, founder-led research initiative run by Usman.</p>

        <h2>The research questionnaire</h2>
        <p>
          If you submit it, we store your answers, your agency details and, only if you give one, your email address. We
          use them to understand how agencies work. We may describe patterns across many responses, without naming you or
          your agency.
        </p>

        <h2>The founding beta application</h2>
        <p>
          We store what you submit, including your name, role and business email, so that we can review the application,
          decide on selection and reply to you.
        </p>

        <h2>Separate, optional permissions</h2>
        <p>Taking part never signs you up for anything else. Each of these is its own unticked box:</p>
        <ul>
          <li><strong>Email updates.</strong> Occasional news about the initiative, only if you tick it.</li>
          <li><strong>Publicity or recording.</strong> Permission for us to contact you and ask. It does not allow us to quote, name or record you; we would ask separately first.</li>
        </ul>

        <h2>Drafts on your device</h2>
        <p>While you fill in a form, a draft is kept in your own browser and removed after you submit. Permission boxes are never saved in drafts.</p>

        <h2>Analytics, only with your permission</h2>
        <p>
          If you choose &ldquo;Allow&rdquo; on the banner, we record page views, link clicks, the referring website,
          campaign tags in the address and whether a guide message was sent (not what it said). A random identifier in
          your browser links these together. We do not store your IP address in our analytics and use no advertising
          trackers. Change your mind any time with &ldquo;Privacy preferences&rdquo; in the footer.
        </p>

        <h2>The website guide</h2>
        <p>Messages you type into the <Link href="/guide">guide</Link> are sent to an AI model provider to produce a reply. Please don&rsquo;t include confidential or personal information.</p>

        <h2>Service providers</h2>
        <p>The site is designed to use Vercel for hosting, Supabase for storage and NVIDIA&rsquo;s AI API for the guide. Each processes data to provide its service and may do so outside your country.</p>

        <h2>Keeping and deleting it</h2>
        <p>Submissions are kept while the research is active. You can ask to see, correct or delete yours, or to withdraw a permission, at any time.</p>

        <h2>Contact</h2>
        {CONTACT_EMAIL ? (
          <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any privacy request.</p>
        ) : (
          <p>
            A dedicated contact address has not been published yet. Until it is, you can use whichever channel you were
            invited through.
          </p>
        )}
      </article>
    </>
  );
}
