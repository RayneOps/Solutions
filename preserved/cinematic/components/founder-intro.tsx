import Image from "next/image";
import { TextLink } from "@/components/flagship";
import styles from "./founder.module.css";

export const founderName = "Abubakar Usman Damilare";
export const founderRole = "Founder, RayneOps";

export function FounderPortrait({ thumbnail = false }: { thumbnail?: boolean }) {
  return (
    <div className={thumbnail ? styles.thumbnail : styles.portrait}>
      <Image
        src="/brand/founder-portrait.webp"
        alt={thumbnail ? "" : "Abstract placeholder for the founder portrait"}
        fill
        preload={!thumbnail}
        sizes={thumbnail ? "(max-width: 480px) 100px, 220px" : "(max-width: 700px) 92vw, (max-width: 1100px) 39vw, 460px"}
      />
    </div>
  );
}

export function FounderIntro() {
  return (
    <section className={`shell section ${styles.homeSection}`} aria-labelledby="home-founder-heading">
      <div className={styles.homeIntro}>
        <FounderPortrait thumbnail />
        <div className={styles.homeCopy}>
          <p className="eyebrow">Meet the founder</p>
          <h2 id="home-founder-heading">{founderName}</h2>
          <p className={styles.role}>{founderRole}</p>
          <p className="lede">I’m building RayneOps around a simple idea. Technology should make useful work easier and give people more time to do it.</p>
          <TextLink href="/founder">Read the founder’s story</TextLink>
        </div>
      </div>
    </section>
  );
}
