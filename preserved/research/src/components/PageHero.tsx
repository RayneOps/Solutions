import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { ParallaxImage } from "./ParallaxImage";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  position = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: StaticImageData;
  position?: string;
}) {
  return (
    <section className="page-hero">
      <ParallaxImage src={image} priority position={position} speed={0.08} />
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
