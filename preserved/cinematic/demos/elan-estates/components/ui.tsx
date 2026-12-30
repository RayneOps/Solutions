import { demoPath } from "../demo-paths";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Wordmark() {
  return <Link href={demoPath("/")} className="wordmark" aria-label="ÉLAN Estates home"><span>ÉLAN</span><small>ESTATES</small></Link>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Action({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "text" }) {
  return <Link href={href} className={`action action-${variant}`}>{children}{variant === "text" ? <ArrowUpRight aria-hidden size={16} /> : <ArrowRight aria-hidden size={17} />}</Link>;
}

export function EnquiryBand({ heading = "Let’s find your place in Dubai." }: { heading?: string }) {
  return <section className="enquiry-band"><div className="wrap enquiry-content" data-reveal>
    <Eyebrow>Private consultation</Eyebrow><h2>{heading}</h2>
    <p>Explore a residence with us or tell us what you’re looking for.</p>
    <Action href={demoPath("/contact")}>Make an enquiry</Action>
  </div></section>;
}
