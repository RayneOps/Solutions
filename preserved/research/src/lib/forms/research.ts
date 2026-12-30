import type { FormConfig } from "./types";
import { AGENCY_SIZES, EMIRATES, optionalConsents } from "./shared";

export const researchForm: FormConfig = {
  id: "research",
  steps: [
    {
      id: "agency",
      title: "Your agency",
      intro: "A little context so we can read your answers properly.",
      fields: [
        { name: "agencyName", label: "Agency name", type: "text", required: true, maxLength: 120, autoComplete: "organization" },
        { name: "website", label: "Website", type: "url", placeholder: "example.com", hint: "Optional" },
        { name: "emirate", label: "Main emirate of operation", type: "select", required: true, options: EMIRATES },
        {
          name: "role", label: "Your role", type: "select", required: true,
          options: [
            { value: "owner", label: "Owner / Managing director" },
            { value: "sales-manager", label: "Sales or leasing manager" },
            { value: "agent", label: "Agent / Broker" },
            { value: "operations", label: "Operations / Administration" },
            { value: "marketing", label: "Marketing" },
            { value: "other", label: "Other" },
          ],
        },
        { name: "agencySize", label: "Agency size", type: "radio", required: true, options: AGENCY_SIZES },
      ],
    },
    {
      id: "enquiries",
      title: "Enquiries",
      intro: "How do prospective buyers, tenants and landlords reach you?",
      fields: [
        {
          name: "enquiryChannels", label: "Where do enquiries come from?", type: "multi", required: true,
          hint: "Select all that apply",
          options: [
            { value: "phone", label: "Phone calls" },
            { value: "whatsapp", label: "WhatsApp" },
            { value: "email", label: "Email" },
            { value: "portals", label: "Property portals" },
            { value: "website", label: "Our website" },
            { value: "social", label: "Social media" },
            { value: "walk-in", label: "Walk-ins" },
            { value: "referrals", label: "Referrals" },
            { value: "other", label: "Other" },
          ],
        },
        {
          name: "enquiryChannelsOther", label: "Which other channels?", type: "text", maxLength: 160,
          showIf: { field: "enquiryChannels", includes: "other" },
        },
        {
          name: "responseTime", label: "How quickly do you typically first respond?", type: "radio", required: true,
          options: [
            { value: "minutes", label: "Within minutes" },
            { value: "hour", label: "Within an hour" },
            { value: "same-day", label: "The same day" },
            { value: "next-day", label: "Next day or later" },
            { value: "varies", label: "It varies a lot" },
          ],
        },
        {
          name: "responseChallenges", label: "What makes responding hard?", type: "multi", hint: "Select all that apply",
          options: [
            { value: "after-hours", label: "Enquiries outside working hours" },
            { value: "volume", label: "Volume of enquiries" },
            { value: "languages", label: "Handling multiple languages" },
            { value: "duplicates", label: "Duplicate enquiries across channels" },
            { value: "unqualified", label: "Many low-intent enquiries" },
            { value: "availability", label: "Team availability" },
            { value: "none", label: "No real challenge" },
          ],
        },
      ],
    },
    {
      id: "leads",
      title: "Leads & follow-up",
      intro: "How enquiries become conversations and, eventually, deals.",
      fields: [
        {
          name: "leadManagement", label: "How do you manage leads today?", type: "radio", required: true,
          options: [
            { value: "crm", label: "A CRM" },
            { value: "spreadsheets", label: "Spreadsheets" },
            { value: "messaging", label: "Mostly WhatsApp, phone and email" },
            { value: "portal-tools", label: "Portal-provided tools" },
            { value: "mixed", label: "A mix of the above" },
            { value: "none", label: "No formal process" },
          ],
        },
        {
          name: "crmName", label: "Which CRM?", type: "text", maxLength: 120, hint: "Optional",
          showIf: { field: "leadManagement", equals: "crm" },
        },
        {
          name: "qualification", label: "How are new leads qualified?", type: "radio", required: true,
          options: [
            { value: "structured", label: "A consistent, structured process" },
            { value: "agent-led", label: "Each agent decides" },
            { value: "rarely", label: "Rarely — we follow up with everyone" },
            { value: "none", label: "We don't really qualify" },
          ],
        },
        {
          name: "followUp", label: "How does follow-up work?", type: "radio", required: true,
          options: [
            { value: "automated-reminders", label: "Systematic reminders / tasks" },
            { value: "manual", label: "Agents track it themselves" },
            { value: "adhoc", label: "Ad hoc — when there's time" },
            { value: "rarely", label: "Often it doesn't happen" },
          ],
        },
      ],
    },
    {
      id: "operations",
      title: "Operations",
      intro: "The administrative work behind the scenes.",
      fields: [
        {
          name: "adminBottlenecks", label: "Where does admin time go?", type: "multi", required: true,
          hint: "Select up to four",
          maxSelected: 4,
          options: [
            { value: "listings", label: "Creating and updating listings" },
            { value: "viewings", label: "Scheduling viewings" },
            { value: "documents", label: "Collecting documents" },
            { value: "contracts", label: "Contracts and paperwork" },
            { value: "reporting", label: "Reporting" },
            { value: "property-management", label: "Property management requests" },
            { value: "coordination", label: "Coordinating the team" },
            { value: "other", label: "Something else" },
          ],
        },
        {
          name: "adminOther", label: "What else?", type: "text", maxLength: 200,
          showIf: { field: "adminBottlenecks", includes: "other" },
        },
      ],
    },
    {
      id: "ai",
      title: "AI-assisted work",
      intro: "No pitch here. We simply want your honest view.",
      fields: [
        {
          name: "aiInterest", label: "How interested are you in AI-assisted workflows?", type: "radio", required: true,
          options: [
            { value: "very", label: "Very interested" },
            { value: "somewhat", label: "Somewhat interested" },
            { value: "unsure", label: "Not sure yet" },
            { value: "not-interested", label: "Not interested" },
          ],
        },
        {
          name: "capabilities", label: "Which would be most valuable?", type: "multi", hint: "Select all that apply",
          showIf: { field: "aiInterest", notEquals: "not-interested" },
          options: [
            { value: "receptionist", label: "Enquiry handling (receptionist)" },
            { value: "sales", label: "Lead qualification & follow-up" },
            { value: "operations", label: "Administrative & property operations" },
            { value: "connected", label: "All of them, connected" },
          ],
        },
        {
          name: "concerns", label: "What concerns would you have?", type: "multi", hint: "Select all that apply",
          showIf: { field: "aiInterest", notEquals: "not-interested" },
          options: [
            { value: "privacy", label: "Client data and privacy" },
            { value: "accuracy", label: "Accuracy" },
            { value: "experience", label: "Impact on client experience" },
            { value: "cost", label: "Cost" },
            { value: "adoption", label: "Team adoption" },
            { value: "language", label: "Arabic and multilingual quality" },
          ],
        },
        { name: "comments", label: "Anything else we should understand?", type: "textarea", maxLength: 2000, hint: "Optional" },
      ],
    },
    {
      id: "finish",
      title: "Finish",
      intro: "Optional contact details, and your consent.",
      fields: [
        {
          name: "contactEmail", label: "Email", type: "email", autoComplete: "email",
          hint: "Optional — only if you'd like us to share findings or follow up",
        },
        {
          name: "consent", type: "consent", required: true, short: "Research participation",
          label: "I agree to take part in this research and for RayneOps to store my answers. I can ask for them to be deleted.",
        },
        ...optionalConsents("contactEmail"),
      ],
    },
  ],
};
