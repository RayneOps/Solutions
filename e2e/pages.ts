export const SERVICE_PAGES = [
  { slug: "customer-enquiry-automation", name: "Customer Enquiry & Communication Automation" },
  { slug: "ai-agents-task-automation", name: "AI Agents & Task Automation" },
  { slug: "business-integrations", name: "Business Systems Integration" },
  { slug: "document-knowledge-automation", name: "Document & Knowledge Automation" },
  { slug: "digital-workplace", name: "Digital Workplace Solutions" },
  { slug: "custom-ai-systems", name: "Custom AI Systems" },
] as const;

export const PAGES = [
  "/",
  "/solutions",
  ...SERVICE_PAGES.map((service) => `/solutions/${service.slug}`),
  "/how-we-work",
  "/demonstrations",
  "/about",
  "/contact",
  ...["/privacy", "/terms", "/cookies", "/enquiry-data"],
];

export const LEGAL_PAGES = [
  { path: "/privacy", title: "Privacy Policy" },
  { path: "/terms", title: "Terms of Use" },
  { path: "/cookies", title: "Cookie Policy" },
  { path: "/enquiry-data", title: "Enquiry data notice" },
] as const;

export const ORIGIN = "https://solutions.rayneops.dev";
