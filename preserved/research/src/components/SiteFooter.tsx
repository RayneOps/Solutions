import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { Brand } from "./Brand";
import { PrivacyPreferences } from "./ConsentBanner";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-about">
          <Brand />
          <p>
            An independent, founder-led research initiative exploring how intelligent technology could help UAE real
            estate businesses work, serve and grow.
          </p>
        </div>
        <nav aria-label="Initiative">
          <h2>Initiative</h2>
          <Link href="/#initiative">The research</Link>
          <Link href="/#platform">The platform vision</Link>
          <Link href="/about">Founder story</Link>
          <Link href="/guide">Ask the guide</Link>
        </nav>
        <nav aria-label="Take part">
          <h2>Take part</h2>
          <Link href="/research">Research questionnaire</Link>
          <Link href="/beta">Founding beta</Link>
          <Link href="/privacy">Privacy</Link>
          {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>}
          <PrivacyPreferences />
        </nav>
      </div>
      <p className="footer-note">
        RayneOps is an early-stage initiative. The capabilities described on this site are proposed and under research;
        they are not available products. RayneOps does not currently operate an office in the UAE.
      </p>
      <div className="footer-base">
        <span>© 2026 RAYNEOPS</span>
        <span>AN INDEPENDENT UAE REAL ESTATE RESEARCH INITIATIVE</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
