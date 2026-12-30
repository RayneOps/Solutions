import type { Metadata } from "next";
import { FormStage } from "@/components/FormStage";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { betaForm } from "@/lib/forms/beta";
import { IMAGES } from "@/lib/images";
import { pageOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founding beta",
  description:
    "Apply to become an early research and beta partner for the RayneOps UAE real estate initiative. Applications are reviewed individually; participation is subject to selection.",
  alternates: { canonical: "/beta" },
  openGraph: pageOpenGraph("/beta", "Founding beta | RayneOps"),
};

const stages = [
  ["You apply", "Four short steps about your agency, how you work and why you would like to take part."],
  ["We review", "Every application is read individually, with an eye for a range of agency sizes and ways of working."],
  ["We reply", "You hear back at your business email. Places are limited by what one founder can do well."],
  ["We work together", "Selected agencies give feedback on early ideas. Nobody is obliged to buy anything."],
];

export default function BetaPage() {
  return (
    <>
      <FormStage
        eyebrow="Founding beta · by application"
        title={<>Help shape it <em>from the start.</em></>}
        lead="We are looking for a small group of UAE agencies to work with as early research and beta partners."
        image={IMAGES.burj}
        points={[
          "Participation is subject to selection; applying does not guarantee a place.",
          "The platform is at the research stage. There is no finished product to hand over.",
          "Nothing is promised about features, timelines or pricing.",
          "Applying does not subscribe you to marketing.",
        ]}
      >
        <MultiStepForm
          config={betaForm}
          endpoint="/api/beta"
          startEvent="beta_start"
          doneEvent="beta_submit"
          submitLabel="Submit application"
          success={{
            title: "Application received.",
            body: (
              <>
                <p>Thank you for applying. We review every application individually and will reply to your business email.</p>
                <p>Participation is subject to selection, so this confirmation does not guarantee a place.</p>
              </>
            ),
          }}
        />
      </FormStage>

      <section className="process-band">
        <h2 className="display">What happens <em>after you apply.</em></h2>
        <ol>
          {stages.map(([t, d], i) => (
            <li key={t}>
              <span>0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
