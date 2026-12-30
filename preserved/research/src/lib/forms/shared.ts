import type { Field, Option } from "./types";

export const EMIRATES: Option[] = [
  "Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah",
].map((e) => ({ value: e.toLowerCase().replace(/\s+/g, "-"), label: e }));

export const AGENCY_SIZES: Option[] = [
  { value: "solo", label: "Just me" },
  { value: "2-5", label: "2–5 people" },
  { value: "6-20", label: "6–20 people" },
  { value: "21-50", label: "21–50 people" },
  { value: "51+", label: "More than 50" },
];

/**
 * Optional permissions, always separate from participation, never pre-ticked.
 * `dependsOn` hides them until there is an email address to use.
 */
export function optionalConsents(dependsOn?: string): Field[] {
  const showIf = dependsOn ? { field: dependsOn, notEquals: "" } : undefined;
  return [
    {
      name: "marketingConsent", type: "consent", short: "Promotional updates", showIf,
      label: "Optional: send me occasional email updates about the initiative.",
    },
    {
      name: "publicityConsent", type: "consent", short: "Open to publicity or recording requests", showIf,
      label: "Optional: you may contact me to ask about being quoted or recorded. This is not permission to publish anything.",
    },
  ];
}
