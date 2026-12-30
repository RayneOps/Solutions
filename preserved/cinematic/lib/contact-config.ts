import "server-only";

import { validEmail } from "./enquiry";

export function enquiryDeliveryConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const sender = process.env.BREVO_SENDER_EMAIL?.trim() ?? "";
  const recipient = process.env.RAYNEOPS_ENQUIRY_EMAIL?.trim() ?? "";

  if (!apiKey || !validEmail(sender) || !validEmail(recipient)) return null;
  return { apiKey, sender, recipient };
}

export function businessContactLinks() {
  const email = process.env.RAYNEOPS_BUSINESS_EMAIL?.trim() ?? "";
  const number = (process.env.RAYNEOPS_WHATSAPP_NUMBER ?? "").trim().replace(/[+ ()-]/g, "");

  return {
    email: validEmail(email) ? `mailto:${encodeURIComponent(email).replace("%40", "@")}` : null,
    whatsapp: /^[1-9]\d{6,14}$/.test(number) ? `https://wa.me/${number}` : null,
  };
}
