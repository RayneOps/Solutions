import { DemoDisclosure } from "@/components/demo-disclosure";
import { demoAsset } from "../demo-paths";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Reveals } from "../components/reveals";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../fonts/cormorant-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/cormorant-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});
const sans = localFont({ src: "../fonts/manrope.woff2", weight: "400 700", variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  icons: { icon: demoAsset("/icon.png") },
  metadataBase: new URL(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  title: { default: "ÉLAN Estates | Distinctive Dubai Residences", template: "%s | ÉLAN Estates" },
  description: "An editorial collection of fictional villas, penthouses and island residences in Dubai, presented by RayneOps.",
  openGraph: {
    title: "ÉLAN Estates | Distinctive Dubai Residences",
    description: "Discover a curated demonstration collection of Dubai residences.",
    type: "website",
    siteName: "ÉLAN Estates",
    images: [{ url: demoAsset("/images/hero.webp") }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <DemoDisclosure service="real-estate" />
    <SiteHeader /><main id="main">{children}</main><SiteFooter /><Reveals />
  </body></html>;
}
