import { DIRECT_EMAIL } from "@/lib/config/site";

type Env = Record<string, string | undefined>;

/** Enquiries go to the same RayneOps inbox as the corporate website unless overridden. */
export function enquiryRecipient(env: Env = process.env): string {
  return env.ENQUIRY_RECIPIENT?.trim() || DIRECT_EMAIL;
}
