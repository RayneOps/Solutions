import type { Metadata } from "next";
import { ContactBanner, PageIntro, Process, TextLink } from "@/components/flagship";

export const metadata: Metadata = {
  title: "About",
  description: "Learn how RayneOps designs and develops premium websites for businesses.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <>
    <PageIntro label="About RayneOps" title="Websites built around your business." description="RayneOps designs and develops premium business websites. We bring design, content and development together so customers can understand what you offer and take the next step." />
    <section className="shell section split about-intro"><div><p className="eyebrow">Our approach</p><h2>Start with the work.</h2></div><div><p className="lede">We look at how customers find you, what they need to decide and what happens when they get in touch. That gives us a concrete place to start designing.</p><p className="lede">Whether you need a new website or want to improve an existing one, we agree on the scope and what success should look like before we build.</p><TextLink href="/work">See the live demos</TextLink></div></section>
    <section className="section panel"><div className="shell"><p className="eyebrow">Our process</p><h2>How we work.</h2><Process /></div></section>
    <ContactBanner />
  </>;
}
