import type { Metadata } from "next";

import { LegalDocument, List, TextLink, type LegalSection } from "@/components/legal/legal-document";
import { LEGAL_CONTACT_EMAIL, RATE_LIMIT_RECORD_MAX_MINUTES } from "@/lib/legal/legal-config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Enquiry data notice",
  description: "A short summary of what happens to the information you submit through the RayneOps Solutions enquiry form.",
  path: "/enquiry-data",
});

// A summary of the Privacy Policy for the enquiry form only. It describes src/lib/enquiry/process.ts.
// Where wording differs, the Privacy Policy is the complete statement.

const sections: LegalSection[] = [
  {
    id: "what-you-send",
    title: "What you send",
    body: (
      <List>
        <li>your name, email address, and business or organization</li>
        <li>a phone number, if you choose to give one</li>
        <li>the service you selected and your description of the problem</li>
        <li>your current tools or systems, and an indicative budget range, if you choose to give them</li>
        <li>your confirmation that we may use these details to reply</li>
      </List>
    ),
  },
  {
    id: "what-happens",
    title: "What happens to it",
    body: (
      <List>
        <li>It is sent by email, through Brevo, to the RayneOps enquiry inbox, a Gmail mailbox. It is not stored in a database.</li>
        <li>You receive one acknowledgement email. It does not repeat what you wrote.</li>
        <li>No Brevo contact is created, and you are not added to any newsletter or mailing list.</li>
        <li>We use it only to reply to you, assess your project and, if you wish, prepare a proposal.</li>
      </List>
    ),
  },
  {
    id: "spam-protection",
    title: "Spam protection",
    body: (
      <p>
        A hidden field and the time taken to complete the form help us discard automated submissions. Keyed one-way hashes of your IP
        address and submission are used to limit repeats, and are deleted within {RATE_LIMIT_RECORD_MAX_MINUTES} minutes. No cookies are set.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices",
    body: (
      <p>
        To see, correct or delete your enquiry, email <TextLink href={`mailto:${LEGAL_CONTACT_EMAIL}?subject=Privacy%20request`}>{LEGAL_CONTACT_EMAIL}</TextLink>.
        The full details, including retention and service providers, are in the <TextLink href="/privacy">Privacy Policy</TextLink>.
      </p>
    ),
  },
];

export default function EnquiryDataPage() {
  return (
    <LegalDocument
      title="Enquiry data notice"
      path="/enquiry-data"
      intro={
        <p>
          A one-minute summary of how this website handles the project enquiry form. The{" "}
          <TextLink href="/privacy">Privacy Policy</TextLink> gives the complete picture. Please do not include passwords, credentials or
          confidential documents in an enquiry.
        </p>
      }
      sections={sections}
    />
  );
}
