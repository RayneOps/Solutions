import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./demo-disclosure.module.css";

const disclosure = {
  "real-estate": {
    note: "Fictional listings and illustrative prices.",
    cta: "Build an experience like this",
  },
  architecture: {
    note: "Illustrative concepts for a fictional studio.",
    cta: "Request a website proposal",
  },
  hospitality: {
    note: "Fictional retreat with illustrative rates and availability.",
    cta: "Discuss a website project",
  },
};

export function DemoDisclosure({ service }: { service: keyof typeof disclosure }) {
  const { note, cta } = disclosure[service];

  return (
    <aside className={styles.bar} aria-label="About this demonstration">
      <div className={styles.inner}>
        <p><strong>RayneOps demo.</strong> {note}</p>
        <Link href={`/contact?service=${service}`}>{cta} <ArrowUpRight size={14} aria-hidden /></Link>
      </div>
    </aside>
  );
}
