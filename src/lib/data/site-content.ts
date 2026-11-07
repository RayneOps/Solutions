import { CORPORATE_LINKS } from "@/lib/config/site";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const primaryNav: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Demonstrations", href: "/demonstrations" },
  { label: "About", href: "/about" },
];

export const PRIMARY_CTA = { label: "Discuss your automation project", href: "/contact" } as const;

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Solutions",
    links: [
      { label: "All solutions", href: "/solutions" },
      { label: "Customer enquiries", href: "/solutions/customer-enquiry-automation" },
      { label: "AI agents & tasks", href: "/solutions/ai-agents-task-automation" },
      { label: "Systems integration", href: "/solutions/business-integrations" },
      { label: "Documents & knowledge", href: "/solutions/document-knowledge-automation" },
      { label: "Digital workplace", href: "/solutions/digital-workplace" },
      { label: "Custom AI systems", href: "/solutions/custom-ai-systems" },
    ],
  },
  {
    heading: "Working with us",
    links: [
      { label: "How we work", href: "/how-we-work" },
      { label: "Demonstrations", href: "/demonstrations" },
      { label: "About", href: "/about" },
      { label: "Project enquiry", href: "/contact" },
    ],
  },
  {
    heading: "RayneOps",
    links: [
      { label: "rayneops.dev", href: CORPORATE_LINKS.home, external: true },
      { label: "Company", href: CORPORATE_LINKS.company, external: true },
      { label: "Insights", href: CORPORATE_LINKS.insights, external: true },
    ],
  },
  {
    // This site's own legal documents. Corporate legal pages are deliberately not linked here.
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Enquiry data notice", href: "/enquiry-data" },
      { label: "Privacy requests", href: "/privacy#privacy-requests" },
    ],
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  activities: string[];
  youProvide: string;
  youReceive: string;
}

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discovery",
    summary: "We learn how the work is done today, who is involved, and where time or quality is lost.",
    activities: ["A short conversation about the process and its goals", "A look at the tools and data involved", "An early view on whether automation is a sensible fit"],
    youProvide: "Someone who knows the process well, and an hour or two of their time.",
    youReceive: "A plain-language summary of the opportunity, or an honest view that automation is not the right answer.",
  },
  {
    number: "02",
    title: "Workflow assessment",
    summary: "We map the process step by step and identify which steps can be automated, which need judgement, and which should stay as they are.",
    activities: ["Step-by-step process map", "Data, access and integration checks", "Risks, constraints and approval points identified"],
    youProvide: "Example cases, sample documents or records, and read access where appropriate.",
    youReceive: "A workflow map with the proposed automation points and human checkpoints marked.",
  },
  {
    number: "03",
    title: "Solution design",
    summary: "We agree the scope of a first version, how it will be measured, and what it will deliberately not do.",
    activities: ["Scope, success measures and exclusions", "Architecture and tool choices", "Estimated running costs and a written proposal"],
    youProvide: "Decisions on scope, approval rules and acceptable providers.",
    youReceive: "A written proposal with scope, approach, timeline estimate and pricing before any build begins.",
  },
  {
    number: "04",
    title: "Implementation",
    summary: "We build against your real tools in small increments, so you can see progress and adjust early.",
    activities: ["Incremental build with regular reviews", "Integrations configured with least-privilege access", "Logging and alerting included from the start"],
    youProvide: "Access to the systems in scope, and feedback at each review.",
    youReceive: "Working increments you can try, rather than a single reveal at the end.",
  },
  {
    number: "05",
    title: "Testing and validation",
    summary: "We test on real examples before anything runs unattended, and record the known limits.",
    activities: ["Testing against representative cases", "Approval rules and failure handling checked", "Accuracy and limitations documented"],
    youProvide: "Representative test cases and someone to review results.",
    youReceive: "A record of what was tested, what passed, and where human review remains necessary.",
  },
  {
    number: "06",
    title: "Handover and support",
    summary: "You receive documentation, training for the people who run it, and support terms agreed in writing.",
    activities: ["Operating guide and technical documentation", "Training for the people who use and oversee it", "Agreed support and improvement arrangements"],
    youProvide: "The people who will own the workflow day to day.",
    youReceive: "A system your team understands, with a clear owner and support scope.",
  },
];

export const problemsAddressed = [
  { title: "Enquiries wait too long", detail: "Requests arrive faster than they can be sorted, and the important ones are not always answered first." },
  { title: "The same details are typed twice", detail: "Information moves between tools by copy and paste, and errors are found late." },
  { title: "Knowledge is hard to find", detail: "Answers exist in documents and inboxes, but finding them takes longer than it should." },
  { title: "Routine steps take skilled time", detail: "Multi-step administration fills hours that could go to work that needs judgement." },
  { title: "Requests rely on memory", detail: "Internal requests and approvals move through messages, and status means chasing." },
  { title: "Generic tools do not fit", detail: "Off-the-shelf AI covers the general case, but not your data, rules and steps." },
];

export const oversightPrinciples = [
  { title: "People approve what matters", detail: "Actions that send, commit, pay or delete wait for a named person unless you decide otherwise." },
  { title: "Uncertainty goes to a person", detail: "When confidence is low, the workflow hands over with the context gathered so far, instead of guessing." },
  { title: "Everything is logged", detail: "Inputs, decisions and actions are recorded so you can see what happened and why." },
  { title: "Access is limited", detail: "Each workflow gets only the permissions it needs, using credentials held outside the code." },
];

export const generalFaq = [
  {
    question: "Do you publish fixed prices?",
    answer: "No. Cost depends on the process, the systems involved and the level of oversight needed. After an initial conversation we provide a written proposal with scope and pricing before any work begins.",
  },
  {
    question: "How long does a project take?",
    answer: "It depends on scope. We usually recommend a small first phase that can be tested quickly, and we give a timeline estimate in the proposal rather than a promise up front.",
  },
  {
    question: "Will the automation act without a person?",
    answer: "Only where you decide it should, and only after testing. Consequential actions keep a human approval step by default.",
  },
  {
    question: "Which AI models and tools do you use?",
    answer: "We choose per project, based on the task, data sensitivity, cost and your preferences. Where data is sensitive, we agree acceptable providers and settings with you before processing anything.",
  },
  {
    question: "Do you only work with particular industries?",
    answer: "No. The examples on this site mention real estate, hospitality and professional services to make the workflows concrete, but they are illustrations, not a list of past clients.",
  },
  {
    question: "Can we see a demonstration?",
    answer: "Demonstrations are being prepared and will be published on the demonstrations page once they show working systems. Until then, we are happy to walk through a relevant workflow with you.",
  },
];
