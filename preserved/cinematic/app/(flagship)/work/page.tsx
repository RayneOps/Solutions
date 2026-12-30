import type { Metadata } from "next";
import { ContactBanner, PageIntro, ProjectGrid } from "@/components/flagship";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore the RayneOps demonstrations for luxury real estate, architecture and hospitality.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <>
    <PageIntro label="Portfolio" title="Selected work." description="Explore three fictional brands created by RayneOps to show how different businesses can present their work, help customers find what they need and turn interest into an enquiry." />
    <section className="shell section work-projects" aria-label="Demonstration projects"><ProjectGrid detailed /></section>
    <ContactBanner />
  </>;
}
