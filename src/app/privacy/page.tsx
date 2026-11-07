import type { Metadata } from "next";

import { LegalDocument, List, Strong, TextLink, type LegalSection } from "@/components/legal/legal-document";
import {
  DUPLICATE_WINDOW_MINUTES,
  LEGAL_CONTACT_EMAIL,
  LEGAL_SITE,
  OPERATOR_NAME,
  OPERATOR_SERVICE_LINE,
  PROCESSORS,
  RATE_LIMIT_RECORD_MAX_MINUTES,
  RATE_LIMIT_WINDOW_MINUTES,
} from "@/lib/legal/legal-config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "How RayneOps handles personal information on solutions.rayneops.dev, including project enquiries, email delivery and rate limiting.",
  path: "/privacy",
});

const mail = `mailto:${LEGAL_CONTACT_EMAIL}`;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website, {LEGAL_SITE}, is operated by {OPERATOR_NAME}. It presents {OPERATOR_SERVICE_LINE}, the RayneOps business line that
          designs and builds AI automation for other organizations. In this policy, &ldquo;RayneOps&rdquo;, &ldquo;we&rdquo; and
          &ldquo;us&rdquo; mean RayneOps as the operator of this website.
        </p>
        <p>
          RayneOps decides why and how the information described here is used. For any question about this policy or your information,
          write to <TextLink href={mail}>{LEGAL_CONTACT_EMAIL}</TextLink>.
        </p>
        <p>
          This policy covers this website only. The corporate website, rayneops.dev, has its own policies, which apply to your use of
          that site.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          <Strong>When you browse.</Strong> You can read every page without giving us any information. As with any website, our hosting
          provider processes standard request information to deliver pages, such as your IP address, browser type, the address requested
          and the time. This website has no accounts, sets no cookies and loads no analytics or advertising tools.
        </p>
        <p>
          <Strong>When you send a project enquiry.</Strong> The enquiry form collects:
        </p>
        <List>
          <li>your name</li>
          <li>your email address</li>
          <li>your business or organization name</li>
          <li>a telephone number, if you choose to give one</li>
          <li>the automation service you selected</li>
          <li>your description of the process or problem</li>
          <li>your current tools or business systems, if you choose to give them</li>
          <li>an indicative budget range, if you choose to give one</li>
          <li>
            your confirmation that we may use these details to reply to you. The form cannot be sent without it, and the notification we
            receive records the time of submission.
          </li>
        </List>
        <p>
          <Strong>Anti-spam and security information.</Strong> The form contains a hidden field that people do not see, and records how
          long the form was open before it was sent. We use these only to discard automated submissions. To limit abuse, the enquiry
          endpoint also uses your IP address, email address and enquiry to compute short-lived keyed hashes, as described in{" "}
          <TextLink href="#security-processing">section 5</TextLink>.
        </p>
        <p>
          <Strong>When you email us directly.</Strong> If you write to {LEGAL_CONTACT_EMAIL}, we receive your email address, your message
          and anything you attach.
        </p>
        <p>
          Please do not send passwords, access credentials, payment details or confidential documents through the form or by email. If a
          project later needs access to systems or sensitive data, we agree a suitable method with you in writing.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <>
        <p>We use enquiry information to:</p>
        <List>
          <li>read and reply to your enquiry</li>
          <li>understand your requirements and judge whether automation is a sensible fit</li>
          <li>arrange a conversation and, if you want one, prepare a written proposal</li>
          <li>send you one acknowledgement email confirming that your enquiry arrived</li>
          <li>protect the form and this website against spam, abuse and repeated submissions</li>
        </List>
        <p>
          We use your information because you asked us to respond to an enquiry and confirmed that we may do so, and to take the steps you
          request before any agreement is made. We use security information because protecting the website and its users is necessary.
        </p>
        <p>
          We do not sell your information, use it for advertising, or use it to build marketing profiles.
        </p>
      </>
    ),
  },
  {
    id: "email-delivery",
    title: "How enquiries are delivered",
    body: (
      <>
        <p>This website does not keep enquiries in a database. When you send the form:</p>
        <List>
          <li>
            The enquiry is checked on our server, then sent as an email notification to the RayneOps enquiry inbox, which is a Gmail
            mailbox. The notification contains every field you completed and the time of submission, and is set up so that our reply goes
            straight to you.
          </li>
          <li>
            The notification is sent through <Strong>Brevo</Strong>, a transactional email service. Brevo also sends you a single
            acknowledgement. The acknowledgement names the service you selected, but does not repeat your description or other free text.
            If you reply to it, your reply comes to the same RayneOps enquiry inbox.
          </li>
          <li>
            We do not create a contact record for you in Brevo, and we do not add you to any newsletter or mailing list. Submitting an
            enquiry never subscribes you to marketing. Any RayneOps newsletter is separate and requires its own sign-up.
          </li>
          <li>
            Our server logs record only the outcome of each submission, such as &ldquo;sent&rdquo; or &ldquo;rejected&rdquo;. They do not
            record what you wrote.
          </li>
        </List>
        <p>
          After that, your enquiry continues as an ordinary email conversation between you and RayneOps.
        </p>
      </>
    ),
  },
  {
    id: "security-processing",
    title: "Rate limiting and security processing",
    body: (
      <>
        <p>To stop the form being misused, the enquiry endpoint keeps short-lived records:</p>
        <List>
          <li>
            a <Strong>keyed one-way hash of your IP address</Strong>, to limit the number of submissions from one address to five in any{" "}
            {RATE_LIMIT_WINDOW_MINUTES}-minute period
          </li>
          <li>
            a <Strong>keyed one-way hash of your email address</Strong>, so that one address receives at most one acknowledgement email in
            any {RATE_LIMIT_WINDOW_MINUTES} minutes
          </li>
          <li>
            a <Strong>keyed one-way hash of your email address, selected service and description</Strong>, held for{" "}
            {DUPLICATE_WINDOW_MINUTES} minutes so an accidental second submission is not sent twice
          </li>
        </List>
        <p>
          A keyed one-way hash is a fixed-length code computed from the original information and a secret key. It lets us recognize a repeat
          without storing your IP address, email address or description. Because a code can still relate to you, we treat it as personal
          information. These records contain no enquiry text and are deleted automatically within {RATE_LIMIT_RECORD_MAX_MINUTES} minutes.
          They are held in Upstash, a data storage service. If these protections are unavailable, the form pauses and asks you to email us
          directly, rather than sending emails without them.
        </p>
        <p>This processing does not use cookies and does not identify you across visits or across websites.</p>
      </>
    ),
  },
  {
    id: "service-providers",
    title: "Service providers who receive information",
    body: (
      <>
        <p>
          We use the following providers to run this website. They process information for us to provide their service, and under their
          own terms and privacy policies.
        </p>
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {PROCESSORS.map((processor) => (
            <li key={processor.name} className="p-5 text-sm">
              <h3 className="font-display text-base font-semibold text-fg">{processor.name}</h3>
              <dl className="mt-3 space-y-2">
                <div>
                  <dt className="font-medium text-fg">Purpose</dt>
                  <dd className="mt-0.5">{processor.role}</dd>
                </div>
                <div>
                  <dt className="font-medium text-fg">Information received</dt>
                  <dd className="mt-0.5">{processor.receives}</dd>
                </div>
                {processor.conditional ? (
                  <div>
                    <dt className="font-medium text-fg">When used</dt>
                    <dd className="mt-0.5">{processor.conditional}</dd>
                  </div>
                ) : null}
              </dl>
            </li>
          ))}
        </ul>
        <p>
          The fonts on this website are served from our own hosting, so loading a page does not contact a font provider. No demonstration
          videos are published yet. When they are, a video player loads from its provider only after you choose to play it, and this
          policy and the <TextLink href="/cookies">Cookie Policy</TextLink> will be updated before then.
        </p>
        <p>
          We may also disclose information where the law requires it, or where it is needed to protect the rights, property or safety of
          RayneOps, our users or others.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers",
    body: (
      <p>
        Our providers operate infrastructure in several countries, so your information may be processed outside the country where you
        live, including in the United States and the European Union. Data protection laws in those countries may differ from yours. Where
        the law requires safeguards for such transfers, we rely on the transfer mechanisms our providers make available under their terms.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long information is kept",
    body: (
      <>
        <p>We do not keep information for longer than we need it. In practice:</p>
        <List>
          <li>
            <Strong>Enquiry emails and correspondence</Strong> are kept in the RayneOps inbox for as long as they are needed to deal with
            your enquiry, any resulting project, and our reasonable business and legal record-keeping. We then delete them.
          </li>
          <li>
            <Strong>Brevo delivery logs</Strong> are kept by Brevo for the period its service settings determine.
          </li>
          <li>
            <Strong>Hosting request logs</Strong> are kept by Vercel for the period its service determines.
          </li>
          <li>
            <Strong>Rate-limiting and duplicate-detection records</Strong> are deleted automatically within{" "}
            {RATE_LIMIT_RECORD_MAX_MINUTES} minutes.
          </li>
        </List>
        <p>You can ask us to delete your enquiry at any time, as described below.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <List>
          <li>ask what personal information we hold about you and receive a copy</li>
          <li>ask us to correct information that is wrong or incomplete</li>
          <li>ask us to delete your information</li>
          <li>object to or ask us to restrict how we use it</li>
          <li>withdraw your confirmation, which stops further use of your enquiry for replying to you</li>
          <li>complain to the data protection authority where you live</li>
        </List>
        <p>
          You can make any of these requests, whether or not you are sure a particular law applies to you, and we will tell you how we
          have handled it. We may need to keep some information where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "privacy-requests",
    title: "How to make a privacy request",
    body: (
      <>
        <p>
          Email <TextLink href={`${mail}?subject=Privacy%20request`}>{LEGAL_CONTACT_EMAIL}</TextLink> with the subject &ldquo;Privacy
          request&rdquo;. Please say what you would like us to do and send it from the email address you used in your enquiry, so we can
          find your messages. If we cannot confirm that the request comes from you, we may ask for a little more information before acting on
          it.
        </p>
        <p>
          We will respond within the time required by the law that applies to you, and tell you what we have done.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect information",
    body: (
      <p>
        This website is served over HTTPS. Enquiries are checked on the server before they are sent, the email service credentials are
        kept on the server and never sent to your browser, and enquiries are not copied into a database. No method of transmission or
        storage is completely secure, but we take reasonable steps to protect the information you send us.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website is intended for businesses and organizations. It is not directed at children, and we do not knowingly collect
        information from them. If you believe a child has sent us information, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We will update this policy when the way this website handles information changes, for example before enabling demonstration videos
        or any new third-party service. The date at the top shows when it last changed. Where a change is significant, we will make it clear
        on this page.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      path="/privacy"
      intro={
        <p>
          This policy explains what information this website collects, why, who receives it, how long it is kept and how you can make a
          request about it. In short: you can browse without being tracked, and when you send an enquiry we use it to reply to you and for
          nothing else.
        </p>
      }
      sections={sections}
    />
  );
}
