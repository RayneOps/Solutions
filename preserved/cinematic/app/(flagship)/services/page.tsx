import type { Metadata } from "next";
import { ContactBanner, PageIntro, ServiceGrid } from "@/components/flagship";

export const metadata: Metadata = {
  title: "Services",
  description: "Business, real estate, architecture and hospitality websites designed and developed by RayneOps.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <>
    <PageIntro label="Services" title="Website design and development." description="Commission a new website or improve an existing one, with design and development tailored to your industry and audience." />
    <section className="shell section work-projects" aria-label="RayneOps services"><ServiceGrid detailed /></section>
    <ContactBanner />
  </>;
}
