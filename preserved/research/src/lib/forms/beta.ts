import type { FormConfig } from "./types";
import { AGENCY_SIZES, EMIRATES, optionalConsents } from "./shared";

export const betaForm: FormConfig = {
  id: "beta",
  steps: [
    {
      id: "agency",
      title: "Your agency",
      fields: [
        { name: "agencyName", label: "Agency name", type: "text", required: true, maxLength: 120, autoComplete: "organization" },
        { name: "website", label: "Website", type: "url", placeholder: "example.com", hint: "Optional" },
        { name: "emirate", label: "Main emirate of operation", type: "select", required: true, options: EMIRATES },
        { name: "agencySize", label: "Agency size", type: "radio", required: true, options: AGENCY_SIZES },
      ],
    },
    {
      id: "contact",
      title: "Contact person",
      fields: [
        { name: "contactName", label: "Full name", type: "text", required: true, maxLength: 120, autoComplete: "name" },
        { name: "contactRole", label: "Your role", type: "text", maxLength: 120, autoComplete: "organization-title" },
        { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email" },
      ],
    },
    {
      id: "workflows",
      title: "How you work today",
      fields: [
        {
          name: "currentTools", label: "Which tools do you use today?", type: "multi", required: true, hint: "Select all that apply",
          options: [
            { value: "crm", label: "A CRM" },
            { value: "spreadsheets", label: "Spreadsheets" },
            { value: "whatsapp", label: "WhatsApp / WhatsApp Business" },
            { value: "portals", label: "Property portal tools" },
            { value: "email", label: "Email" },
            { value: "website-chat", label: "Website chat" },
            { value: "other", label: "Other" },
          ],
        },
        {
          name: "currentToolsOther", label: "Which others?", type: "text", maxLength: 200,
          showIf: { field: "currentTools", includes: "other" },
        },
        {
          name: "improveAreas", label: "What would you most like to improve?", type: "multi", required: true,
          hint: "Select up to three", maxSelected: 3,
          options: [
            { value: "enquiry-response", label: "Responding to enquiries" },
            { value: "qualification", label: "Qualifying leads" },
            { value: "follow-up", label: "Following up consistently" },
            { value: "viewings", label: "Scheduling viewings" },
            { value: "admin", label: "Administrative work" },
            { value: "reporting", label: "Reporting and visibility" },
          ],
        },
      ],
    },
    {
      id: "participation",
      title: "Participation",
      intro: "Early partners shape what is built. Applications are reviewed and participation is subject to selection.",
      fields: [
        {
          name: "whyParticipate", label: "Why would you like to take part?", type: "textarea",
          required: true, minLength: 20, maxLength: 2000,
        },
        {
          name: "feedback", label: "How could you give feedback?", type: "radio", required: true,
          options: [
            { value: "calls", label: "Regular short calls" },
            { value: "written", label: "Written feedback" },
            { value: "occasional", label: "Occasionally, when I can" },
            { value: "unsure", label: "Not sure yet" },
          ],
        },
        {
          name: "consent", type: "consent", required: true, short: "Beta participation",
          label: "I agree that RayneOps may store and review this application. I understand participation is subject to selection.",
        },
        ...optionalConsents(),
      ],
    },
  ],
};
