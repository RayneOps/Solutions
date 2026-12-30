import type { Metadata } from "next";
import Link from "next/link";
import { GuideChat } from "@/components/GuideChat";
import { PageHero } from "@/components/PageHero";
import { IMAGES } from "@/lib/images";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ask the guide",
  description:
    "Chat with Rayne Guide, an AI assistant that answers questions about the RayneOps UAE real estate research initiative.",
  alternates: { canonical: "/guide" },
  openGraph: pageOpenGraph("/guide", "Ask the guide | RayneOps"),
};

export default function GuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Website guide"
        title={<>Questions about the <em>initiative?</em></>}
        lead="Rayne Guide is an AI assistant that can explain the research, the vision and how to take part."
        image={IMAGES.nightRoad}
        position="center 65%"
      />
      <section className="guide-section">
        <GuideChat />
        <p className="guide-note">
          Conversations are sent to an AI provider to generate answers. Please don&rsquo;t share confidential or personal
          information. You don&rsquo;t need the guide to take part: go straight to the{" "}
          <Link href="/research" className="inline-link">research questionnaire</Link>.
        </p>
      </section>
    </>
  );
}
