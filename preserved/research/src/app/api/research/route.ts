import { handleSubmission } from "@/lib/submissions";
import { researchForm } from "@/lib/forms/research";

export async function POST(request: Request) {
  return handleSubmission(request, {
    table: "research_submissions",
    config: researchForm,
    map: ({ answers, context }) => {
      const { agencyName, website, emirate, role, agencySize, contactEmail, consent, ...rest } = answers;
      return {
        agency_name: agencyName,
        website: website || null,
        emirate,
        respondent_role: role,
        agency_size: agencySize,
        contact_email: contactEmail || null,
        consent: consent === true,
        answers: rest,
        ...context,
      };
    },
  });
}
