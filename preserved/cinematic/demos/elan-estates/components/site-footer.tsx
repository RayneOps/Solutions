import { demoPath } from "../demo-paths";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Wordmark } from "./ui";

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-main">
      <div><Wordmark /><p>Distinctive residences in Dubai.</p></div>
      <nav aria-label="Footer">
        <Link href={demoPath("/collection")}>The Collection</Link><Link href={demoPath("/#developments")}>Developments</Link><Link href={demoPath("/about")}>Our Story</Link><Link href={demoPath("/contact")}>Enquire</Link>
      </nav>
      <a href="#top" className="back-top" aria-label="Back to top"><ArrowUp size={19} aria-hidden /></a>
    </div>
    <div className="footer-bottom"><p>ÉLAN Estates is a fictional demonstration brand. Property names, listings, pricing and availability are illustrative.</p><p>A digital experience by <Link href="/work">RayneOps portfolio ↗</Link></p></div>
  </div></footer>;
}
