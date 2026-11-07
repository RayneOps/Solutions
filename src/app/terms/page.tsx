import type { Metadata } from "next";

import { LegalDocument, List, TextLink, type LegalSection } from "@/components/legal/legal-document";
import { LEGAL_CONTACT_EMAIL, LEGAL_SITE, OPERATOR_NAME, OPERATOR_SERVICE_LINE } from "@/lib/legal/legal-config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use solutions.rayneops.dev, including service descriptions, enquiries and intellectual property.",
  path: "/terms",
});

const mail = `mailto:${LEGAL_CONTACT_EMAIL}`;

const sections: LegalSection[] = [
  {
    id: "operator-and-scope",
    title: "Operator and scope",
    body: (
      <>
        <p>
          {LEGAL_SITE} is operated by {OPERATOR_NAME} and presents {OPERATOR_SERVICE_LINE}. These terms apply to your use of this website,
          including its pages and its enquiry form. By using the website, you agree to them. If you do not agree, please do not use it.
        </p>
        <p>
          These terms do not cover paid services. Any project is governed by a separate written agreement, as described in{" "}
          <TextLink href="#enquiries-and-agreements">section 4</TextLink>.
        </p>
      </>
    ),
  },
  {
    id: "information-only",
    title: "Service descriptions are for information",
    body: (
      <>
        <p>
          The descriptions of services, capabilities, approaches and tools on this website are general information intended to help you
          decide whether to contact us. They are not an offer, a quotation or a specification, and they do not describe the exact scope of
          any project.
        </p>
        <p>
          What a solution includes, which tools it uses, and how much human review it keeps depend on your process and systems, and are
          agreed for each project in writing.
        </p>
      </>
    ),
  },
  {
    id: "illustrations",
    title: "Illustrative workflows and demonstrations",
    body: (
      <>
        <p>
          Workflow diagrams, sector examples and scenarios on this website are illustrations. They are labelled as illustrative and do not
          describe work carried out for any particular client. Industry examples are not a list of clients.
        </p>
        <p>
          Demonstrations, once published, show representative workflows built with sample data. They show how a type of solution can work,
          not the results a particular project will achieve. Planned demonstrations are descriptions of intent and may change before they
          are published.
        </p>
      </>
    ),
  },
  {
    id: "enquiries-and-agreements",
    title: "Enquiries do not create an agreement",
    body: (
      <>
        <p>
          Sending an enquiry, through the form or by email, does not create a contract, an engagement or any obligation for either of us to
          proceed. We aim to reply to every genuine enquiry, but we may decline any project.
        </p>
        <p>
          If we agree to work together, we will provide a written proposal setting out the scope, approach, timeline estimate and pricing.
          Work begins only once a separate written agreement has been accepted by both parties. That agreement, not these terms or the
          contents of this website, governs the engagement.
        </p>
        <p>
          Budget ranges on the enquiry form are indicative only, to help scope a sensible first phase. They are not prices, quotations or
          minimum fees.
        </p>
      </>
    ),
  },
  {
    id: "no-guarantees",
    title: "No guaranteed outcomes",
    body: (
      <p>
        Automation and AI systems behave differently depending on the data, processes and people involved. Nothing on this website is a
        promise of particular savings, accuracy, timelines or business results. Any commitments about a project are those stated in its
        written agreement.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <>
        <p>
          The content of this website, including its text, diagrams, graphics, design and the RayneOps name and marks, belongs to RayneOps or
          is used with permission. You may view and share pages of this website for your own information, and link to them. You may not copy,
          republish or adapt substantial parts of the website, or use the RayneOps name or marks, without our written permission.
        </p>
        <p>
          Ownership of anything built during a project is set out in that project&rsquo;s written agreement. Nothing on this website grants
          rights in project deliverables.
        </p>
        <p>
          Information you send us in an enquiry remains yours. You allow us to use it to reply to you and to assess your project, as
          described in the <TextLink href="/privacy">Privacy Policy</TextLink>.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using this website, you agree not to:</p>
        <List>
          <li>send enquiries that are false, abusive, unlawful, or on behalf of someone else without their permission</li>
          <li>use the enquiry form for advertising, spam or automated submissions</li>
          <li>send malware, or attempt to probe, disrupt, overload or gain unauthorized access to the website or its systems</li>
          <li>bypass the website&rsquo;s security, rate limiting or anti-spam measures</li>
          <li>send passwords, access credentials or confidential third-party information through the form</li>
        </List>
        <p>We may block or ignore submissions that break these rules.</p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party links and services",
    body: (
      <>
        <p>
          This website links to the corporate RayneOps website, rayneops.dev, which has its own terms and policies. It may name third-party
          tools and platforms that a solution can connect with. Those names are used only to describe compatibility, and do not imply a
          partnership or endorsement unless we say so expressly.
        </p>
        <p>
          We are not responsible for the content or practices of websites and services we do not operate. Your use of them is governed by
          their own terms.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Availability and accuracy",
    body: (
      <p>
        We work to keep this website accurate and available, but we do not guarantee that it will always be available, uninterrupted or free
        of errors, or that every description is complete or current. If you notice something wrong, please tell us.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          This website is provided free of charge, for general information. To the extent the law allows, RayneOps is not liable for loss or
          damage arising from your use of, or reliance on, the website or its content, including indirect or consequential loss.
        </p>
        <p>
          Nothing in these terms excludes or limits any liability that cannot be excluded or limited by law, or affects rights you have as a
          consumer that cannot be waived by contract.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to the website and these terms",
    body: (
      <p>
        We may change, add to or remove content from this website at any time, including service descriptions and demonstrations. We may
        also update these terms. The date at the top shows when they last changed, and the version published here applies to your use of the
        website from that date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms can be sent to <TextLink href={mail}>{LEGAL_CONTACT_EMAIL}</TextLink>. To discuss a project, use the{" "}
        <TextLink href="/contact">project enquiry form</TextLink>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Use"
      path="/terms"
      intro={
        <p>
          These terms explain how you may use this website and what it does, and does not, commit either of us to. They are written to be
          read in a few minutes.
        </p>
      }
      sections={sections}
    />
  );
}
