import type { Metadata } from "next";
import Link from "next/link";
import { FormStage } from "@/components/FormStage";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { researchForm } from "@/lib/forms/research";
import { IMAGES } from "@/lib/images";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research questionnaire",
  description:
    "Share how your UAE real estate agency handles enquiries, leads and operations. A short, six-step questionnaire (about five minutes) for the RayneOps research initiative.",
  alternates: { canonical: "/research" },
  openGraph: pageOpenGraph("/research", "Research questionnaire | RayneOps"),
};

export default function ResearchPage() {
  return (
    <FormStage
      eyebrow="The research"
      title={<>Tell us how your agency <em>really</em> works.</>}
      lead="Six short steps, about five minutes. There are no right answers. We are here to learn."
      image={IMAGES.museum}
      position="28% center"
      points={[
        "Only agency and role details are required. Contact details are optional.",
        "A draft is saved on your device, so you can leave and return.",
        "Taking part does not subscribe you to anything.",
        "Answers are used for research. We do not sell them.",
      ]}
    >
      <MultiStepForm
        config={researchForm}
        endpoint="/api/research"
        startEvent="research_start"
        doneEvent="research_complete"
        submitLabel="Submit my answers"
        success={{
          title: "Thank you. Your answers have been received.",
          body: (
            <>
              <p>Your input helps us understand how UAE agencies work today.</p>
              <p>If you would like to work more closely with us, you can <Link href="/beta" className="inline-link">apply to the founding beta</Link>.</p>
            </>
          ),
        }}
      />
    </FormStage>
  );
}
