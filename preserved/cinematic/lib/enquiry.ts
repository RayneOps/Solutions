import { services } from "./content";

export const enquiryLimits = { name: 100, email: 254, company: 150, description: 3000, budget: 100 };

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  description: string;
  budget: string;
};

export function validEmail(email: string) {
  return email.length <= enquiryLimits.email && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
}

export function validateEnquiry(data: FormData): Enquiry | null {
  const read = (field: string) => {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  const service = read("service");
  const enquiry = {
    name: read("name"),
    email: read("email"),
    company: read("company"),
    description: read("description"),
    budget: read("budget"),
  };

  if (!enquiry.name || !validEmail(enquiry.email) || !enquiry.description) return null;
  if (Object.entries(enquiry).some(([field, value]) => value.length > enquiryLimits[field as keyof typeof enquiryLimits])) return null;
  if (service !== "unsure" && !services.some(({ id }) => id === service)) return null;

  return { ...enquiry, service };
}

export function formatEnquiry(enquiry: Enquiry) {
  const service = services.find(({ id }) => id === enquiry.service)?.title ?? "I’m not sure yet";
  return [
    "RayneOps website enquiry",
    "",
    `Name: ${enquiry.name}`,
    `Business email: ${enquiry.email}`,
    ...(enquiry.company ? [`Company: ${enquiry.company}`] : []),
    `Website type: ${service}`,
    ...(enquiry.budget ? [`Budget: ${enquiry.budget}`] : []),
    "",
    "Project description",
    enquiry.description,
  ].join("\n");
}
