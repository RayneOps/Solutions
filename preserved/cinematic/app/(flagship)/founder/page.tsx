import type { Metadata } from "next";
import { ButtonLink, TextLink } from "@/components/flagship";
import { FounderPortrait, founderName, founderRole } from "@/components/founder-intro";
import styles from "@/components/founder.module.css";

const description = `Meet ${founderName}, the founder of RayneOps, and explore his approach to AI, engineering, automation and digital experiences.`;

export const metadata: Metadata = {
  title: `${founderName}, Founder`,
  description,
  alternates: { canonical: "/founder" },
  openGraph: { title: `${founderName}, Founder of RayneOps`, description },
};

const principles = [
  { title: "Start with a real problem.", detail: "The work begins with understanding where someone gets stuck and what would make their day easier." },
  { title: "Make the complex easier to use.", detail: "Good design helps people understand what a system does and what to do next." },
  { title: "Give people time back.", detail: "Automate the repetitive steps so people can spend more time on work that needs their judgement." },
  { title: "Build around real users.", detail: "Talk to the people who will use a product and pay attention to how it fits into their work." },
  { title: "Keep learning through experiments.", detail: "Build a small version, see how it works in practice, and use what you learn to decide what to change." },
];

const ecosystem = [
  { name: "RayneOps", detail: "A studio designing and developing premium websites for businesses.", href: "/about" },
  { name: "ProspectOS", detail: "An AI-powered go-to-market and business growth platform." },
  { name: "NovrSOC", detail: "A security operations and vulnerability management ecosystem." },
  { name: "RayneOps Academy", detail: "An initiative focused on technology education." },
];

const interests = [
  "Artificial intelligence",
  "Robotics and autonomous systems",
  "Mechatronics engineering",
  "Cybersecurity",
  "Software development",
  "Entrepreneurship and product building",
];

export default function FounderPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="founder-heading">
        <div className={`shell ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">The person behind RayneOps</p>
            <h1 id="founder-heading">Building at the intersection of technology and <em>possibility.</em></h1>
            <div className={styles.byline}>
              <p className={styles.name}>{founderName}</p>
              <p className={styles.role}>{founderRole}</p>
            </div>
            <p className="lede">I’m a technology builder working across AI, engineering, automation and digital experiences. I’m building RayneOps around the belief that technology should create practical value for businesses and the people who use it.</p>
            <div className={styles.actions}>
              <ButtonLink href="/about">Explore RayneOps</ButtonLink>
              <ButtonLink href="#connect" secondary>Connect</ButtonLink>
            </div>
          </div>
          <FounderPortrait />
        </div>
      </section>

      <section className={`shell section ${styles.editorial}`} aria-labelledby="founder-story">
        <div>
          <p className="eyebrow">The story</p>
          <h2 id="founder-story">From mechatronics to RayneOps.</h2>
        </div>
        <div className={styles.prose}>
          <p>My background is in mechatronics engineering. I’m drawn to robotics and autonomous systems because they bring mechanical design, electronics and software together. AI adds a question I keep coming back to. How can a system make better decisions in the conditions it actually operates in?</p>
          <p>That curiosity also drives my interest in building technology products and businesses. I like taking an idea far enough to see what happens when someone tries to use it, then working out what needs to change.</p>
          <p>RayneOps is where I bring those interests together. At RayneOps, I put that way of thinking into practice by building websites that make it easier for businesses to present their work and for customers to connect with them.</p>
        </div>
      </section>

      <section className="panel section" aria-labelledby="founder-philosophy">
        <div className={`shell ${styles.editorial}`}>
          <div>
            <p className="eyebrow">The philosophy</p>
            <h2 id="founder-philosophy">Principles I build by.</h2>
          </div>
          <ul className={styles.principles}>
            {principles.map(({ title, detail }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`shell section ${styles.ecosystem}`} aria-labelledby="founder-ecosystem">
        <p className="eyebrow">RayneOps and other interests</p>
        <h2 id="founder-ecosystem">What I’m building.</h2>
        <p className="lede">RayneOps provides website design and development. The other initiatives reflect my wider interests as a builder.</p>
        <dl className={styles.ecosystemList}>
          {ecosystem.map(({ name, detail, href }) => (
            <div key={name}>
              <dt>{href ? <TextLink href={href}>{name}</TextLink> : name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`shell section ${styles.interests}`} aria-labelledby="founder-interests">
        <h2 id="founder-interests">Areas of interest.</h2>
        <ul>
          {interests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </section>

      <section className={`shell section ${styles.connect}`} id="connect" aria-labelledby="founder-connect">
        <div className={`contact-banner ${styles.message}`}>
          <div>
            <p className="eyebrow">Connect</p>
            <h2 id="founder-connect">Let’s build something meaningful.</h2>
            <p>If you run a business with a problem RayneOps could help solve, I’d like to hear what you’re working on. I’d also like to hear from founders and builders looking to collaborate, technology enthusiasts with an idea to share, and potential partners who see a place to work together.</p>
          </div>
          <ButtonLink href="/contact">Contact RayneOps</ButtonLink>
        </div>
      </section>
    </>
  );
}
