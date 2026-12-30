import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import { FounderIntro } from "@/components/founder-intro";
import { ButtonLink, ContactBanner, Process, ProjectGrid, ServiceGrid, TextLink } from "@/components/flagship";

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-art"><Image src="/brand/hero.webp" alt="" fill preload sizes="100vw" /></div>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Premium website design & development</p>
          <h1>Websites that make businesses <span>stand out.</span></h1>
          <p>We design and build premium websites that help businesses present their brand, showcase their work and connect with customers.</p>
          <div className="hero-actions"><ButtonLink href="/contact">Start a project</ButtonLink><ButtonLink href="/work" secondary>Explore our work</ButtonLink></div>
        </div>
        <a className="hero-scroll" href="#featured" aria-label="Scroll to featured work"><ArrowDown size={16} aria-hidden /></a>
      </div>
    </section>

    <section className="shell section" id="featured">
      <div className="section-head"><div><p className="eyebrow">Featured work</p><h2>Explore three website demos.</h2></div><TextLink href="/work">View all work</TextLink></div>
      <ProjectGrid />
    </section>

    <section className="section panel"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">What we do</p><h2>Website design and<br className="desktop-break" /> development.</h2></div><TextLink href="/services">Explore services</TextLink></div>
      <ServiceGrid />
    </div></section>

    <section className="shell section split">
      <div><p className="eyebrow">Why RayneOps</p><h2>One team for design<br className="desktop-break" /> and development.</h2></div>
      <div><p className="lede">We plan your site around what customers need to see, how they browse and what they should be able to do next.</p>
        <ul className="check-list"><li><Check size={17} aria-hidden />Customer journeys designed around a clear next step</li><li><Check size={17} aria-hidden />Responsive layouts that work from phone to desktop</li><li><Check size={17} aria-hidden />A practical scope, with outcomes agreed before work begins</li></ul>
        <TextLink href="/about">About RayneOps</TextLink>
      </div>
    </section>

    <section className="panel section"><div className="shell"><p className="eyebrow">Our process</p><h2>How we work.</h2><Process /></div></section>
    <FounderIntro />
    <ContactBanner />
  </>;
}
