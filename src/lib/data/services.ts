/**
 * The six approved RayneOps AI Automation service categories.
 *
 * These are service categories with illustrative examples. None of the workflows or sector
 * examples below describes a delivered client project, and none implies a finished product.
 * Slugs match the corporate website (rayneops.dev/solutions/*) so cross-links stay stable.
 */

export const SERVICE_SLUGS = [
  "customer-enquiry-automation",
  "ai-agents-task-automation",
  "business-integrations",
  "document-knowledge-automation",
  "digital-workplace",
  "custom-ai-systems",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

/** trigger: what starts the flow · ai: model-assisted step · system: deterministic step in a connected tool · human: a person decides · output: the result */
export type StepKind = "trigger" | "ai" | "system" | "human" | "output";

export interface WorkflowStep {
  kind: StepKind;
  label: string;
  detail: string;
}

export interface Workflow {
  title: string;
  scenario: string;
  steps: WorkflowStep[];
}

export interface Service {
  slug: ServiceSlug;
  number: string;
  name: string;
  shortName: string;
  glyph: "enquiry" | "agent" | "integration" | "document" | "workplace" | "custom";
  headline: string;
  /** Used as the meta description and card summary. Keep under 160 characters. */
  summary: string;
  problem: string[];
  whoFor: string[];
  automates: { title: string; detail: string }[];
  workflow: Workflow;
  integrations: { group: string; examples: string }[];
  safeguards: string[];
  considerations: { title: string; detail: string }[];
  /** Sector illustrations. Always presented as illustrative, never as delivered work. */
  illustrations: { sector: string; example: string }[];
  faq: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "customer-enquiry-automation",
    number: "01",
    name: "Customer Enquiry & Communication Automation",
    shortName: "Customer enquiries",
    glyph: "enquiry",
    headline: "Answer every enquiry promptly, and keep people on the conversations that need them.",
    summary:
      "Enquiry handling that categorizes incoming requests, drafts or sends approved responses, and routes each one to the right person with context attached.",
    problem: [
      "Enquiries arrive through web forms, email and messaging, often faster than the people responsible can sort them. Simple questions wait behind complex ones, and promising leads go cold while the inbox is triaged by hand.",
      "When someone does pick a request up, the details have usually been retyped from one tool to another, and the history of earlier conversations is somewhere else.",
    ],
    whoFor: [
      "Businesses whose enquiry volume regularly outpaces the people who answer it",
      "Teams that answer the same questions many times a week",
      "Organizations that need out-of-hours enquiries acknowledged and queued properly",
    ],
    automates: [
      { title: "Website enquiry handling", detail: "Form and email submissions captured in one place, with the key details extracted." },
      { title: "Categorization and routing", detail: "Requests sorted by topic, urgency or location and assigned under rules you define." },
      { title: "FAQ assistance", detail: "Answers drafted from your approved information, not from the open internet." },
      { title: "Follow-up workflows", detail: "Reminders and follow-ups scheduled so open enquiries are not forgotten." },
      { title: "Human handoff", detail: "A clear summary passed to a person whenever a request is outside the rules." },
      { title: "Communication history", detail: "Each exchange recorded against the contact in the system you already use." },
    ],
    workflow: {
      title: "An enquiry from first message to human follow-up",
      scenario: "A customer submits an enquiry through a website form.",
      steps: [
        { kind: "trigger", label: "Enquiry received", detail: "A web form submission arrives with the customer's message." },
        { kind: "ai", label: "Categorized", detail: "Topic and urgency are identified, with a confidence level." },
        { kind: "ai", label: "Response drafted", detail: "A reply is prepared from your approved answers and templates." },
        { kind: "human", label: "Approval rule", detail: "Routine replies follow your rules; anything uncertain waits for a person." },
        { kind: "system", label: "Routed", detail: "The request and a summary are assigned to the right team member." },
        { kind: "output", label: "Followed up", detail: "The conversation is logged and a follow-up is scheduled if needed." },
      ],
    },
    integrations: [
      { group: "Channels", examples: "Website forms, shared inboxes, messaging platforms" },
      { group: "Records", examples: "CRM, help-desk or booking systems" },
      { group: "Team", examples: "Email notifications, team chat, task tools" },
    ],
    safeguards: [
      "You decide which replies may be sent automatically and which always need approval.",
      "Low-confidence classifications are routed to a person instead of being guessed.",
      "Responses are drafted only from information you have approved.",
      "Every automated message is logged with the rule that allowed it.",
    ],
    considerations: [
      { title: "Approved answer source", detail: "Good responses depend on a maintained set of answers, policies and templates. Part of the work is assembling it." },
      { title: "Channel access", detail: "Each channel needs API or mailbox access with appropriate permissions." },
      { title: "Tone and escalation rules", detail: "We agree tone, escalation triggers and response limits before anything is sent." },
    ],
    illustrations: [
      { sector: "Real estate", example: "Viewing requests sorted by property and area, with a drafted reply for an agent to approve." },
      { sector: "Hospitality", example: "Out-of-hours booking questions acknowledged and queued with a summary for the morning team." },
      { sector: "Professional services", example: "New-client enquiries routed to the right practice area with the key facts extracted." },
    ],
    faq: [
      {
        question: "Will customers know they are receiving an automated reply?",
        answer: "That is your decision, and we recommend being open about it. We can label automated acknowledgements and make it easy to reach a person.",
      },
      {
        question: "Can it work with the inbox and CRM we already use?",
        answer: "Usually, if the tools provide API or mailbox access. We confirm this during the workflow assessment before proposing a design.",
      },
    ],
  },
  {
    slug: "ai-agents-task-automation",
    number: "02",
    name: "AI Agents & Task Automation",
    shortName: "AI agents & tasks",
    glyph: "agent",
    headline: "Agents that follow your process, and stop where judgement is needed.",
    summary:
      "Task-focused AI agents that work through defined, multi-step processes with limited tool access and approval points before consequential actions.",
    problem: [
      "Many administrative processes are a chain of small steps: find the information, compare it, fill in a template, update a record, tell someone. Each step is simple, but together they take hours, and the work is easy to get slightly wrong.",
      "A general-purpose chatbot cannot do this safely. It has no defined process, no limits on what it may change, and no record of what it did.",
    ],
    whoFor: [
      "Teams with repeatable multi-step processes that are currently done by hand",
      "Organizations ready to write down approval rules for automated actions",
      "Operations that need a reviewable record of what was done and why",
    ],
    automates: [
      { title: "Multi-step task assistance", detail: "A defined sequence carried out step by step, with checks between steps." },
      { title: "Research and organization", detail: "Information gathered from approved sources and arranged into a consistent format." },
      { title: "Internal workflow execution", detail: "Records updated and tasks created through the tools the agent is permitted to use." },
      { title: "Approval-based task handling", detail: "Consequential actions held for a person to approve, edit or reject." },
      { title: "Repetitive administration", detail: "Recurring reports, reconciliations and preparation work completed on schedule." },
    ],
    workflow: {
      title: "An authorised task through to a reviewable result",
      scenario: "A team member asks an agent to prepare a weekly status summary.",
      steps: [
        { kind: "trigger", label: "Task authorised", detail: "A permitted user starts a defined task, or a schedule does." },
        { kind: "system", label: "Scope checked", detail: "The agent confirms the task is within its allowed actions." },
        { kind: "ai", label: "Information gathered", detail: "Relevant data is collected from the approved sources only." },
        { kind: "ai", label: "Result prepared", detail: "A draft summary or set of proposed actions is produced." },
        { kind: "human", label: "Reviewed", detail: "A person approves, edits or rejects the result." },
        { kind: "output", label: "Completed and logged", detail: "Approved actions are carried out and every step is recorded." },
      ],
    },
    integrations: [
      { group: "Data sources", examples: "Spreadsheets, databases, internal APIs" },
      { group: "Work tools", examples: "Project and task management, document storage" },
      { group: "Communication", examples: "Email and team messaging for review requests" },
    ],
    safeguards: [
      "Each agent has a written scope listing what it may and may not do.",
      "Tool access is limited to the minimum the process needs.",
      "Actions that send, delete, pay or commit wait for human approval.",
      "Activity logs show inputs, steps and outputs for every run.",
    ],
    considerations: [
      { title: "Process definition first", detail: "Agents work best on processes that can be written down. Unclear processes are mapped before anything is built." },
      { title: "Known limits", detail: "Language models can make mistakes. We test on real examples and document where human review remains necessary." },
      { title: "Running costs", detail: "Model usage has an ongoing cost that depends on volume. We estimate it during solution design." },
    ],
    illustrations: [
      { sector: "Real estate", example: "Preparing a weekly pipeline summary from listings, enquiries and viewing notes for a manager to review." },
      { sector: "Hospitality", example: "Compiling supplier order suggestions from usage records, held for approval before ordering." },
      { sector: "Professional services", example: "Preparing follow-up tasks and draft emails after a client meeting, sent only once approved." },
    ],
    faq: [
      {
        question: "Can an agent act without anyone checking it?",
        answer: "Only for actions you have explicitly approved as low-risk, and only after testing. Consequential actions keep a human approval step.",
      },
      {
        question: "What happens when the agent is unsure?",
        answer: "It stops and asks. Uncertain or out-of-scope situations are handed to a person with the information gathered so far.",
      },
    ],
  },
  {
    slug: "business-integrations",
    number: "03",
    name: "Business Systems Integration",
    shortName: "Systems integration",
    glyph: "integration",
    headline: "Enter information once, and keep it consistent everywhere it is needed.",
    summary:
      "Integrations between the CRM, forms, finance and operations tools you already use, with monitoring so failed transfers are visible.",
    problem: [
      "Most businesses run on several tools chosen at different times for different reasons. Information is copied between them by hand, so records drift apart and no one is sure which one is right.",
      "When a transfer fails or a field is mistyped, the error is usually found weeks later, in a report or by a customer.",
    ],
    whoFor: [
      "Operations teams reconciling data between systems by hand",
      "Businesses whose tools do not talk to each other",
      "Teams that need to know when an automated transfer has failed",
    ],
    automates: [
      { title: "CRM integrations", detail: "Contacts, deals and activity kept in step with the tools around the CRM." },
      { title: "Form-to-CRM workflows", detail: "Submissions validated and written to the right records, without retyping." },
      { title: "Notifications", detail: "The right people told when an important event happens, in the channel they use." },
      { title: "Data synchronization", detail: "Matching records kept consistent across systems, with conflict rules." },
      { title: "Cross-platform processes", detail: "A business event in one tool triggering the follow-on steps in others." },
      { title: "API-driven integrations", detail: "Custom connections where no ready-made connector exists." },
    ],
    workflow: {
      title: "A business event updating connected systems",
      scenario: "An approved order or signed agreement needs to reach several systems.",
      steps: [
        { kind: "trigger", label: "Event approved", detail: "A record is approved or a document is signed in the source system." },
        { kind: "system", label: "Data validated", detail: "Required fields are checked and formats normalized." },
        { kind: "system", label: "Systems updated", detail: "The CRM and operations tools are updated in the agreed order." },
        { kind: "system", label: "Team notified", detail: "The responsible team receives a short, specific notification." },
        { kind: "human", label: "Exceptions reviewed", detail: "Failed or conflicting updates are flagged for a person to resolve." },
        { kind: "output", label: "Records consistent", detail: "Every system reflects the same, traceable change." },
      ],
    },
    integrations: [
      { group: "Customer systems", examples: "CRM, marketing and help-desk tools" },
      { group: "Operations", examples: "Booking, property-management, inventory and scheduling tools" },
      { group: "Finance", examples: "Accounting and invoicing, where APIs permit" },
      { group: "Connection methods", examples: "REST APIs, webhooks, scheduled imports" },
    ],
    safeguards: [
      "Failed transfers raise an alert instead of failing silently.",
      "Conflicting records are held for review rather than overwritten.",
      "Credentials are stored in the hosting platform's secret store, never in code.",
      "Changes are traceable to the event that caused them.",
    ],
    considerations: [
      { title: "API availability", detail: "What is possible depends on each tool's API, plan level and rate limits. We check these first." },
      { title: "Source of truth", detail: "We agree which system owns each type of record, so updates flow in one clear direction." },
      { title: "Monitoring and ownership", detail: "Someone on your team should own the alerts. We set that up as part of handover." },
    ],
    illustrations: [
      { sector: "Real estate", example: "A signed tenancy agreement updating the CRM, creating move-in tasks and notifying the property manager." },
      { sector: "Hospitality", example: "Confirmed group bookings reconciled nightly against invoicing, with mismatches flagged." },
      { sector: "Professional services", example: "A new engagement in the CRM creating the matching project, folder and billing record." },
    ],
    faq: [
      {
        question: "Do you replace our existing tools?",
        answer: "No. The aim is to connect the tools you already use. If a tool cannot support what you need, we will say so and explain the options.",
      },
      {
        question: "Is this AI, or ordinary integration work?",
        answer: "Often it is ordinary, deterministic integration, which is the right choice when rules are clear. AI is added only where it helps, such as reading unstructured input.",
      },
    ],
  },
  {
    slug: "document-knowledge-automation",
    number: "04",
    name: "Document & Knowledge Automation",
    shortName: "Documents & knowledge",
    glyph: "document",
    headline: "Get the useful information out of your documents, with the source shown.",
    summary:
      "Document intake, classification and extraction, plus grounded search across your own documents, with source citations and a review step.",
    problem: [
      "Important information sits in contracts, reports, forms and guides that are slow to read and hard to search. Staff re-read the same documents to answer the same questions.",
      "Data trapped in PDFs and scans rarely reaches the systems that need it, or it reaches them through manual retyping.",
    ],
    whoFor: [
      "Teams whose answers depend on long or numerous documents",
      "Organizations processing a steady flow of similar forms or files",
      "Anyone who needs extracted data checked before it is used",
    ],
    automates: [
      { title: "Document intake", detail: "Files collected from email, uploads or shared folders into one queue." },
      { title: "Classification", detail: "Documents sorted by type so each one follows the right process." },
      { title: "Information extraction", detail: "Named fields pulled into a structured format, with confidence levels." },
      { title: "Knowledge search", detail: "Questions answered from your documents, with the passage it came from." },
      { title: "Internal document assistance", detail: "Help locating the right policy, template or reference quickly." },
      { title: "Structured summaries", detail: "Consistent summaries of long documents in a format your team agrees." },
    ],
    workflow: {
      title: "A business document turned into structured information",
      scenario: "A sample document, such as an agreement or application form, arrives for processing.",
      steps: [
        { kind: "trigger", label: "Document received", detail: "A file arrives by email, upload or shared folder." },
        { kind: "ai", label: "Classified", detail: "The document type is identified so the right fields are expected." },
        { kind: "ai", label: "Fields extracted", detail: "Key details are extracted with a confidence level for each." },
        { kind: "human", label: "Review queue", detail: "Low-confidence or missing fields are checked by a person." },
        { kind: "system", label: "Written to systems", detail: "Approved data is written to the target system or spreadsheet." },
        { kind: "output", label: "Structured record", detail: "A structured record with a link back to the source document." },
      ],
    },
    integrations: [
      { group: "Document sources", examples: "Shared drives, email attachments, upload forms" },
      { group: "Knowledge", examples: "Internal wikis and knowledge bases" },
      { group: "Destinations", examples: "Spreadsheets, databases, CRM or case records" },
    ],
    safeguards: [
      "Answers cite the document and passage they came from.",
      "When the documents do not contain an answer, the system says so instead of guessing.",
      "Extracted data passes a review step before it is written anywhere important.",
      "Access rules limit who can search which documents.",
    ],
    considerations: [
      { title: "Document quality", detail: "Poor scans and handwriting reduce accuracy. We test on a representative sample first." },
      { title: "Sensitive content", detail: "We agree where documents are processed and stored, and which model providers are acceptable, before work starts." },
      { title: "Measured accuracy", detail: "We report accuracy on your own sample documents and keep human review where it is needed." },
    ],
    illustrations: [
      { sector: "Real estate", example: "Key dates and terms extracted from lease documents into a review table before reaching the CRM." },
      { sector: "Hospitality", example: "Staff questions about procedures answered from the operations manual, with the page cited." },
      { sector: "Professional services", example: "Incoming application forms checked for missing fields before a person reviews them." },
    ],
    faq: [
      {
        question: "Will our documents be used to train AI models?",
        answer: "We select providers and settings that do not train on your data, and we confirm the terms with you before processing any documents.",
      },
      {
        question: "How accurate is the extraction?",
        answer: "It depends on the documents. We measure it on a sample of yours and design the review step around the results.",
      },
    ],
  },
  {
    slug: "digital-workplace",
    number: "05",
    name: "Digital Workplace Solutions",
    shortName: "Digital workplace",
    glyph: "workplace",
    headline: "Internal requests that move to completion without chasing.",
    summary:
      "Structured internal workflows for requests, approvals, coordination and knowledge access, built on the tools your team already uses.",
    problem: [
      "Much of the coordination inside a team happens through messages and memory: who asked for what, who needs to approve it, and whether it was done. Requests get lost, and the same questions come up repeatedly.",
      "Heavy enterprise tools are often too much for a small or mid-sized team, so the work stays informal.",
    ],
    whoFor: [
      "Small and mid-sized teams with informal request and approval processes",
      "Managers who spend time chasing status updates",
      "Teams adopting AI tools without a plan for how they fit into daily work",
    ],
    automates: [
      { title: "Request management", detail: "Requests submitted through one structured form, with the right details captured." },
      { title: "Task coordination", detail: "Work assigned, tracked and handed over between people clearly." },
      { title: "Internal workflows", detail: "Repeatable processes, such as onboarding or purchasing, mapped into steps." },
      { title: "Operational notifications", detail: "Short, relevant updates sent when something needs attention." },
      { title: "Knowledge access", detail: "Quick answers to common internal questions from approved material." },
      { title: "Lightweight internal tools", detail: "Small, focused tools where a spreadsheet is no longer enough." },
    ],
    workflow: {
      title: "An internal request through review to completion",
      scenario: "A team member submits an internal request, such as equipment or access.",
      steps: [
        { kind: "trigger", label: "Request submitted", detail: "A structured form captures what is needed and why." },
        { kind: "system", label: "Routed", detail: "The request goes to the right approver with context attached." },
        { kind: "human", label: "Reviewed", detail: "The approver accepts, rejects or asks for more information." },
        { kind: "system", label: "Assigned", detail: "Approved work is assigned and the requester is told." },
        { kind: "output", label: "Completed and recorded", detail: "Completion is confirmed and the request history is kept." },
      ],
    },
    integrations: [
      { group: "Communication", examples: "Workplace chat and email" },
      { group: "Work management", examples: "Task, ticketing and approval tools" },
      { group: "Knowledge", examples: "Shared documents and internal wikis" },
    ],
    safeguards: [
      "Approvals stay with the people responsible for them.",
      "Requests and decisions are recorded, so status is visible without chasing.",
      "Permissions follow your existing roles and accounts.",
      "Automated reminders are limited so they do not become noise.",
    ],
    considerations: [
      { title: "Adoption", detail: "Workflows only help if people use them. We design with the team and include short training." },
      { title: "Existing tools first", detail: "We build on the chat, email and work tools already in place wherever possible." },
      { title: "Start small", detail: "We recommend one or two high-friction workflows first, then extend based on what works." },
    ],
    illustrations: [
      { sector: "Real estate", example: "Maintenance requests routed to the right contractor contact with photos and property details attached." },
      { sector: "Hospitality", example: "Shift-swap requests reviewed by a supervisor and confirmed back to staff automatically." },
      { sector: "Professional services", example: "New-starter onboarding tasks assigned across IT, HR and the team lead." },
    ],
    faq: [
      {
        question: "Is this a product we subscribe to?",
        answer: "No. It is a service: we design and implement workflows on your tools, and you own the result.",
      },
      {
        question: "Do we need new software?",
        answer: "Often not. Where a new tool is genuinely needed, we explain why and help you choose it.",
      },
    ],
  },
  {
    slug: "custom-ai-systems",
    number: "06",
    name: "Custom AI Systems",
    shortName: "Custom AI systems",
    glyph: "custom",
    headline: "A focused AI application for a problem off-the-shelf tools do not fit.",
    summary:
      "Tailored AI applications and agent integrations, scoped around one measurable outcome and built to be tested, observable and maintainable.",
    problem: [
      "Some problems are specific to how a business works. Off-the-shelf AI tools cover the general case, but not the particular data, rules and steps involved.",
      "Prototypes are easy to make and hard to rely on. Many that impress in a demonstration fail in daily use because they were never tested properly or designed to be maintained.",
    ],
    whoFor: [
      "Teams with a specific workflow that no existing tool supports",
      "Organizations that need AI features they can test, monitor and maintain",
      "Businesses that want a scoped prototype before committing to a larger build",
    ],
    automates: [
      { title: "Tailored AI applications", detail: "Focused tools built around a specific workflow and its data." },
      { title: "Custom agent integrations", detail: "Agents connected to your systems with defined permissions." },
      { title: "Domain-specific automation", detail: "Automation that follows the rules and vocabulary of your field." },
      { title: "Specialized internal systems", detail: "Internal applications with AI features where they help." },
      { title: "AI-enabled business workflows", detail: "Existing workflows extended with model-assisted steps." },
    ],
    workflow: {
      title: "From a defined problem to a maintained system",
      scenario: "A business has a specific problem that existing tools do not address.",
      steps: [
        { kind: "trigger", label: "Problem defined", detail: "One problem and one measurable outcome are agreed." },
        { kind: "system", label: "Scoped prototype", detail: "A small working version tests whether the approach is viable." },
        { kind: "human", label: "Evaluated", detail: "You test the prototype on real cases and decide whether to proceed." },
        { kind: "system", label: "Hardened", detail: "Tests, monitoring, error handling and access control are added." },
        { kind: "output", label: "Handed over", detail: "Documentation and support arrangements are agreed." },
      ],
    },
    integrations: [
      { group: "Your systems", examples: "Existing APIs, databases and file stores" },
      { group: "Hosting", examples: "Cloud accounts you control" },
      { group: "Identity", examples: "Sign-in you already use, where the system needs it" },
    ],
    safeguards: [
      "A prototype stage lets you stop early if the approach does not work.",
      "Automated tests cover the behavior the system relies on.",
      "Monitoring and logs show how the system behaves in use.",
      "You receive the code and documentation needed to maintain it.",
    ],
    considerations: [
      { title: "Clear success measure", detail: "We agree what success looks like before building, so the prototype can be judged fairly." },
      { title: "Ownership and hosting", detail: "We recommend hosting in accounts you control, with costs visible to you." },
      { title: "Ongoing maintenance", detail: "AI systems need upkeep as models and data change. We scope support in writing." },
    ],
    illustrations: [
      { sector: "Real estate", example: "An internal tool that prepares standard property reports from structured inspection notes." },
      { sector: "Hospitality", example: "A review tool for drafted guest responses, with approval tracking and tone guidelines." },
      { sector: "Professional services", example: "A proposal assistant that prepares a first draft from a structured brief and approved clauses." },
    ],
    faq: [
      {
        question: "Do we own what you build?",
        answer: "Ownership and licensing are set out in the project agreement. Our default proposal is that you own the system built for you.",
      },
      {
        question: "What if the prototype shows it will not work?",
        answer: "Then we say so. The prototype stage exists so that a costly build is not the first time the idea is tested.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function isServiceSlug(value: unknown): value is ServiceSlug {
  return typeof value === "string" && (SERVICE_SLUGS as readonly string[]).includes(value);
}
