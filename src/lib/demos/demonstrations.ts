import type { ServiceSlug } from "@/lib/data/services";
import type { Demonstration } from "@/lib/demos/types";
import { isWatchable } from "@/lib/demos/video";

/**
 * One planned demonstration per service category. None has been recorded yet.
 *
 * To publish a demonstration (see README.md, "Adding a demonstration"):
 *  1. Upload the recording to YouTube (unlisted or public) with captions.
 *  2. Set `video: { provider: "youtube", videoId, title, durationLabel }`.
 *  3. Fill in `technologies` with what was actually used.
 *  4. Set `status: "available"` and `verifiedAt` to the date you confirmed the recording.
 * A "Watch demo" control appears only when all of that is true (see isWatchable).
 */
export const demonstrations: Demonstration[] = [
  {
    id: "enquiry-triage",
    serviceSlug: "customer-enquiry-automation",
    title: "Enquiry triage and human follow-up",
    description: "A website enquiry is categorized, answered from approved content, and routed to a person for follow-up.",
    businessScenario: "A customer submits a question through a website form outside working hours.",
    proves: [
      "Categorization of a free-text enquiry",
      "A reply drafted only from approved answers",
      "Routing to a named person with a summary",
    ],
    technologies: [],
    status: "planned",
  },
  {
    id: "agent-reviewable-task",
    serviceSlug: "ai-agents-task-automation",
    title: "An agent task with a review step",
    description: "An agent receives an authorised task, gathers the relevant information, and produces a result for a person to review.",
    businessScenario: "A manager requests a weekly status summary compiled from several sources.",
    proves: [
      "A defined scope the agent stays within",
      "Information gathered from approved sources only",
      "An approval step before anything is sent",
    ],
    technologies: [],
    status: "planned",
  },
  {
    id: "event-driven-integration",
    serviceSlug: "business-integrations",
    title: "An approved event updating connected systems",
    description: "An approved business event updates a connected system and notifies the relevant team.",
    businessScenario: "A confirmed order needs to reach the CRM and the operations team at the same time.",
    proves: [
      "Validation before data is written",
      "Updates across more than one system",
      "Visible handling of a failed update",
    ],
    technologies: [],
    status: "planned",
  },
  {
    id: "document-extraction",
    serviceSlug: "document-knowledge-automation",
    title: "From sample document to structured data",
    description: "A sample business document is classified, its key fields are extracted, and uncertain values go to a review queue.",
    businessScenario: "A sample agreement arrives by email and its key terms are needed in a spreadsheet.",
    proves: [
      "Document classification",
      "Field extraction with confidence levels",
      "A review step for uncertain values",
    ],
    technologies: [],
    status: "planned",
  },
  {
    id: "internal-request-flow",
    serviceSlug: "digital-workplace",
    title: "An internal request through review to completion",
    description: "A team submits an internal request, which moves through a structured review and completion process.",
    businessScenario: "A team member requests equipment and needs a manager's approval.",
    proves: [
      "Structured request capture",
      "Routing to the right approver",
      "Status visible to the requester throughout",
    ],
    technologies: [],
    status: "planned",
  },
  {
    id: "custom-prototype",
    serviceSlug: "custom-ai-systems",
    title: "A scoped custom AI prototype",
    description: "A scoped prototype showing how a custom AI workflow could address a specific, defined business problem.",
    businessScenario: "A team needs first drafts of a standard document prepared from a structured brief.",
    proves: [
      "A problem scoped to one measurable outcome",
      "A working prototype tested on sample cases",
      "Documented limits and next steps",
    ],
    technologies: [],
    status: "planned",
  },
];

export function demoForService(slug: ServiceSlug): Demonstration | undefined {
  return demonstrations.find((demo) => demo.serviceSlug === slug);
}

export function watchableDemos(list: Demonstration[] = demonstrations) {
  return list.filter(isWatchable);
}

export function upcomingDemos(list: Demonstration[] = demonstrations) {
  return list.filter((demo) => !isWatchable(demo));
}

export function demoCtaHref(demo: Demonstration): string {
  return demo.ctaHref ?? `/contact?service=${demo.serviceSlug}`;
}

export const DEMO_STATUS_LABEL: Record<Demonstration["status"], string> = {
  planned: "Planned",
  "in-preparation": "In preparation",
  available: "Available",
};

/**
 * The status shown to visitors. An entry marked "available" without a valid, verified video is
 * shown as "In preparation", so a data-entry mistake can never advertise a demo that cannot be watched.
 */
export function displayStatus(demo: Demonstration): Demonstration["status"] {
  if (demo.status === "available" && !isWatchable(demo)) return "in-preparation";
  return demo.status;
}
