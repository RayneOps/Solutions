import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { ParallaxImage } from "./ParallaxImage";

/**
 * Split layout for the two application journeys: an architectural column that
 * stays in view beside the form, so the first question is visible on arrival.
 */
export function FormStage({
  eyebrow,
  title,
  lead,
  image,
  position = "center",
  points,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image: StaticImageData;
  position?: string;
  points: string[];
  children: ReactNode;
}) {
  return (
    <section className="stage">
      <div className="stage-side">
        <ParallaxImage src={image} priority speed={0} position={position} sizes="(max-width: 960px) 100vw, 44vw" />
        <div className="stage-shade" />
        <div className="stage-intro">
          <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </div>
      <div className="stage-main">
        {children}
        <aside className="stage-notes" aria-label="Good to know">
          <h2>Good to know</h2>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </aside>
      </div>
    </section>
  );
}
