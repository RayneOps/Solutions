import { handleSubmission } from "@/lib/submissions";
import { betaForm } from "@/lib/forms/beta";

export async function POST(request: Request) {
  return handleSubmission(request, {
    table: "beta_applications",
    config: betaForm,
    map: ({ answers, context }) => {
      const { agencyName, website, emirate, agencySize, contactName, contactRole, email, consent, ...rest } = answers;
      return {
        agency_name: agencyName,
        website: website || null,
        emirate,
        agency_size: agencySize,
        contact_name: contactName,
        contact_role: contactRole || null,
        email: typeof email === "string" ? email.toLowerCase() : email,
        consent: consent === true,
        answers: rest,
        ...context,
      };
    },
  });
}
