import { demoAsset, demoPath } from "../../demo-paths";
import Image from "next/image";
import { Action, EnquiryBand, Eyebrow } from "../../components/ui";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata("Our Story", "Explore the design philosophy behind ÉLAN Estates, a fictional luxury property brand by RayneOps.", demoAsset("/images/stair.webp"));

export default function AboutPage() {
  return <>
    <section className="sub-hero about-hero">
      <Image src={demoAsset("/images/stair.webp")} alt="Curving limestone staircase in soft sunlight" fill preload sizes="100vw" />
      <div className="sub-shade" />
      <div className="wrap sub-hero-copy"><Eyebrow>Our Story</Eyebrow><h1>At home <em>in Dubai.</em></h1><p>ÉLAN Estates is a fictional property brand built around the idea that a home should belong to its setting.</p></div>
    </section>
    <section className="section wrap editorial-split" data-reveal>
      <div className="editorial-image"><Image src={demoAsset("/images/interior.webp")} alt="Bronze and limestone interior looking out to a tree" fill sizes="(max-width: 760px) 94vw, 46vw" /></div>
      <div className="editorial-copy"><Eyebrow>Our Approach</Eyebrow><h2>Begin with <em>the place.</em></h2><p>On the coast, we imagine deep terraces and shaded rooms that open to the water. In Downtown, we frame the skyline and give the living spaces room to breathe. The setting tells us where to start.</p><p>Within that framework, we pay attention to the things people live with every day. A cool stone floor, an easy path from kitchen to terrace and a bedroom that catches the morning light.</p><Action href={demoPath("/collection")} variant="text">Explore the collection</Action></div>
    </section>
    <section className="section philosophy"><div className="wrap">
      <div className="section-heading" data-reveal><div><Eyebrow>Architecture & Design</Eyebrow><h2>How we design.</h2></div></div>
      <div className="philosophy-grid" data-reveal>
        <article><h3>Light</h3><p>Orient rooms for daylight and use shade to make outdoor spaces comfortable for longer.</p></article>
        <article><h3>Material</h3><p>Choose stone, wood and bronze for their character and the way they age with use.</p></article>
        <article><h3>Privacy</h3><p>Give the rooms where people gather generous views and create quieter spaces to retreat to.</p></article>
      </div>
    </div></section>
    <EnquiryBand />
  </>;
}
