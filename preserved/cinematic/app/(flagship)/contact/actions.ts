"use server";

import { isIP } from "node:net";
import { headers } from "next/headers";
import { enquiryDeliveryConfig } from "@/lib/contact-config";
import { formatEnquiry, validateEnquiry } from "@/lib/enquiry";

const limits = new Map<string, { attempts: number; expiresAt: number }>();
const windowMs = 10 * 60 * 1000;

function allowEnquiry(key: string) {
  const now = Date.now();
  for (const [client, bucket] of limits) {
    if (bucket.expiresAt <= now) limits.delete(client);
  }

  const bucket = limits.get(key);
  if (!bucket) {
    if (limits.size >= 2000) return false;
    limits.set(key, { attempts: 1, expiresAt: now + windowMs });
    return true;
  }
  if (bucket.attempts >= 4) return false;
  bucket.attempts++;
  return true;
}

export async function sendEnquiry(data: FormData) {
  const config = enquiryDeliveryConfig();
  if (!config) return { ok: false, message: "Online sending is unavailable. You can prepare a copy of your brief." };

  const enquiry = validateEnquiry(data);
  if (!enquiry || data.get("website_url") !== "") {
    return { ok: false, message: "Check your contact details and project fields, then try again." };
  }

  const forwarded = process.env.VERCEL === "1"
    ? (await headers()).get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ?? ""
    : "";
  if (!allowEnquiry(isIP(forwarded) ? forwarded : "unknown")) {
    return { ok: false, message: "Too many attempts. Wait a few minutes or prepare a copy of your brief." };
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": config.apiKey,
      },
      body: JSON.stringify({
        sender: { name: "RayneOps", email: config.sender },
        to: [{ email: config.recipient }],
        replyTo: { email: enquiry.email },
        subject: "New RayneOps website enquiry",
        textContent: formatEnquiry(enquiry),
      }),
    });

    if (response.status === 201) {
      const result = await response.json();
      if (typeof result?.messageId === "string" && result.messageId.trim()) {
        return { ok: true, message: "Your enquiry was accepted for email delivery." };
      }
    }
  } catch {
    // A timeout can occur after provider acceptance. Avoid automatic retries.
  }

  return { ok: false, message: "Email delivery could not be confirmed. You can prepare a copy of your brief." };
}
