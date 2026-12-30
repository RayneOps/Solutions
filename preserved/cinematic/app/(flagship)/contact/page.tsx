import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { TextLink } from "@/components/flagship";
import { businessContactLinks, enquiryDeliveryConfig } from "@/lib/contact-config";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss a website project with RayneOps.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = services.find(({ id }) => id === service)?.id ?? "";
  const canSend = Boolean(enquiryDeliveryConfig());
  const { email, whatsapp } = businessContactLinks();

  return <section className="shell contact-page">
    <div><p className="eyebrow">Contact</p><h1>Let’s talk.</h1>
      <p className="lede">Tell us about the website you want to build or improve. Share your goals, timing and any existing site we should know about.</p>
      {(whatsapp || email) && <div className="contact-actions" aria-label="Direct contact">
        {whatsapp && <a className="action action-primary" href={whatsapp}><MessageCircle size={17} aria-hidden />Message on WhatsApp</a>}
        {email && <a className="action action-secondary" href={email}><Mail size={17} aria-hidden />Email RayneOps</a>}
      </div>}
      <div className="contact-note"><ArrowUpRight size={20} aria-hidden />
        <p>{canSend ? "Send your details to RayneOps by email, or prepare a copy of your brief to keep." : "Online sending is unavailable. You can prepare and copy a brief here. This does not send an enquiry."}</p>
      </div>
      <TextLink href="/services">Explore our services</TextLink>
    </div>
    <ContactForm key={initialService} initialService={initialService} canSend={canSend} />
  </section>;
}
