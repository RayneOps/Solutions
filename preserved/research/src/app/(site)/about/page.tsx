import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import { TrackedLink } from "@/components/TrackedLink";
import { IMAGES } from "@/lib/images";
import { pageOpenGraph, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the founder",
  description:
    "The honest story behind RayneOps: Usman, a Mechatronics Engineering student in Nigeria, is researching how intelligent technology could help UAE real estate businesses.",
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("/about", "About the founder | RayneOps"),
};

const principles = [
  ["Listen before building", "The most useful tools begin with the people who will use them. The research comes first, the software second."],
  ["Say what is true", "RayneOps is early-stage. It will not claim customers, partners or capabilities that do not exist."],
  ["Build practically", "Technology earns its place by removing real friction from real work, not by being impressive."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Usman",
          jobTitle: "Founder, RayneOps",
          url: `${SITE_URL}/about`,
          worksFor: { "@type": "Organization", name: "RayneOps", url: SITE_URL },
        }}
      />
      <PageHero
        eyebrow="The founder"
        title={<>Curiosity builds. <em>Listening leads.</em></>}
        lead="An honest account of who is behind this initiative, and why."
        image={IMAGES.glass}
        position="center 60%"
      />

      <article className="letter">
        <Reveal as="p" className="letter-open">
          I am Usman, founder of RayneOps. I study Mechatronics Engineering in Nigeria, and I am interested in building
          technology that is practical.
        </Reveal>

        <div className="letter-chapter">
          <h2>Why real estate</h2>
          <Reveal className="letter-body">
            <p>
              Real estate in the UAE is ambitious, international and fast-moving. Much of the daily work is also
              communication: answering enquiries, qualifying interest, following up, coordinating people and paperwork.
              That is the kind of work where intelligent technology <em>might</em> help.
            </p>
          </Reveal>
        </div>

        <div className="letter-chapter">
          <h2>What I don&rsquo;t know yet</h2>
          <Reveal className="letter-body">
            <p>
              &ldquo;Might&rdquo; is the important word. I am not in the UAE, I do not run an agency and I do not have
              customers there. I would rather admit that and learn properly than pretend otherwise.
            </p>
            <p>
              This initiative exists to listen to the people who do the work every day, understand where the friction
              really is, and only then decide what is worth building.
            </p>
          </Reveal>
        </div>

        <div className="letter-chapter">
          <h2>Where it could go</h2>
          <Reveal className="letter-body">
            <p>
              The long-term vision is one connected platform: an AI receptionist for enquiries, an AI sales assistant for
              qualification and follow-up, and an AI operations assistant for administrative work. Today these are
              research areas, not products.
            </p>
          </Reveal>
        </div>
      </article>

      <section className="image-band">
        <ParallaxImage src={IMAGES.coast} alt="Aerial view of the Dubai coastline" speed={0.14} position="center 55%" />
        <div className="image-band-shade" />
        <Reveal className="image-band-quote">
          <blockquote>The most useful solutions begin with understanding the people who will use them.</blockquote>
          <span className="signature">Usman · Founder, RayneOps</span>
        </Reveal>
      </section>

      <section className="principles">
        <h2 className="display">How I intend <em>to work.</em></h2>
        <ol>
          {principles.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 80}>
              <span aria-hidden>{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="closing">
        <Reveal className="closing-inner">
          <span className="eyebrow"><span className="eyebrow-line" /> Help me learn</span>
          <h2 className="display">If you work in UAE real estate, <em>I&rsquo;d value your view.</em></h2>
          <p>Share how your agency works, or apply to work with me as an early partner.</p>
          <div className="closing-actions">
            <TrackedLink href="/research" className="button-primary" cta="research" location="about">
              Take part in the research <span aria-hidden>↗</span>
            </TrackedLink>
            <TrackedLink href="/beta" className="button-text" cta="beta" location="about">
              Apply to the founding beta <span aria-hidden>→</span>
            </TrackedLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
