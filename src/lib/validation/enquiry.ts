import { z } from "zod";

import { SERVICE_SLUGS, services, type ServiceSlug } from "@/lib/data/services";

export const NOT_SURE = "not-sure" as const;
const additional={"website-development":"Website design and development","hotel-receptionist":"AI Hotel Receptionist","real-estate-sales-agent":"AI Real Estate Sales Agent","business-operations-assistant":"AI Business Operations Assistant"} as const;
export const SERVICE_OPTIONS = [...SERVICE_SLUGS, ...Object.keys(additional) as (keyof typeof additional)[], NOT_SURE] as const;
export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export function serviceOptionLabel(option: ServiceOption): string {
  if (option === NOT_SURE) return "Not sure yet";
  if(option in additional)return additional[option as keyof typeof additional];
  return services.find((service) => service.slug === option)?.name ?? option;
}

/**
 * Budget is optional and indicative only. Ranges help scope a sensible first phase;
 * none is a price, a quote or a minimum fee.
 */
export const BUDGET_OPTIONS = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "under-5k", label: "Under US$5,000" },
  { value: "5k-15k", label: "US$5,000 to US$15,000" },
  { value: "15k-50k", label: "US$15,000 to US$50,000" },
  { value: "over-50k", label: "Over US$50,000" },
  { value: "prefer-not", label: "Prefer not to say" },
] as const;
export type BudgetValue = (typeof BUDGET_OPTIONS)[number]["value"];
const BUDGET_VALUES = BUDGET_OPTIONS.map((option) => option.value) as [BudgetValue, ...BudgetValue[]];

export function budgetLabel(value: BudgetValue | "" | undefined): string {
  return BUDGET_OPTIONS.find((option) => option.value === value)?.label ?? "Not provided";
}

export const LIMITS = {
  name: 120,
  organization: 160,
  email: 254,
  phone: 32,
  problem: { min: 30, max: 4000 },
  systems: 1000,
} as const;

// Strips control characters (including CR/LF) from single-line fields.
const singleLine = (max: number) =>
  z
    .string()
    .transform((value) => value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim())
    .pipe(z.string().max(max));

const optionalSingleLine = (max: number) => singleLine(max).optional().default("");

export const enquirySchema = z.object({
  name: singleLine(LIMITS.name).pipe(z.string().min(2, "Enter your name.")),
  organization: singleLine(LIMITS.organization).pipe(z.string().min(2, "Enter your business or organization.")),
  email: z.string().trim().max(LIMITS.email).pipe(z.email("Enter a valid email address.")),
  phone: optionalSingleLine(LIMITS.phone).refine(
    (value) => value === "" || /^\+?[0-9 ()./-]{7,}$/.test(value),
    "Enter a valid phone number, or leave this blank.",
  ),
  service: z.enum(SERVICE_OPTIONS, { message: "Select the service closest to your need." }),
  problem: z
    .string()
    .trim()
    .min(LIMITS.problem.min, `Describe the problem in at least ${LIMITS.problem.min} characters.`)
    .max(LIMITS.problem.max, `Keep the description under ${LIMITS.problem.max} characters.`),
  systems: z.string().trim().max(LIMITS.systems, `Keep this under ${LIMITS.systems} characters.`).optional().default(""),
  budget: z.union([z.enum(BUDGET_VALUES), z.literal("")]).optional().default(""),
  consent: z.literal(true, { message: "Please confirm so we can reply to your enquiry." }),
  /** Honeypot. Hidden from people; bots tend to fill it. */
  website: z.string().max(500).optional().default(""),
  /** Milliseconds since the form was rendered, measured in the browser. */
  elapsedMs: z.number().int().nonnegative().max(7 * 24 * 60 * 60 * 1000).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export type EnquiryField = "name" | "organization" | "email" | "phone" | "service" | "problem" | "systems" | "budget" | "consent";

export function fieldErrorsFrom(error: z.ZodError): Partial<Record<EnquiryField, string>> {
  const result: Partial<Record<EnquiryField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as EnquiryField | undefined;
    if (key && !result[key]) result[key] = issue.message;
  }
  return result;
}

export function isServiceOption(value: string | null | undefined): value is ServiceOption {
  return !!value && (SERVICE_OPTIONS as readonly string[]).includes(value);
}

export type { ServiceSlug };
