import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/flagship";
import { Header } from "@/components/header";
import "./styles.css";

const sans = localFont({
  src: "../../demos/atelier-nova/fonts/dm-sans.woff2",
  variable: "--rayne-font",
  weight: "400 700",
  display: "swap",
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const description = "RayneOps designs and develops premium business websites for real estate, architecture, hospitality and other industries.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || (productionHost ? `https://${productionHost}` : "http://localhost:3000")),
  title: { default: "RayneOps | Premium Website Design & Development", template: "%s | RayneOps" },
  description,
  icons: { icon: "/brand/icon.svg" },
  openGraph: { type: "website", siteName: "RayneOps", description, images: ["/brand/hero.webp"] },
};

export default function FlagshipLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={sans.variable}><body id="top" className="rayne">
    <a href="#main" className="skip-link">Skip to content</a>
    <Header /><main id="main" tabIndex={-1}>{children}</main><Footer />
  </body></html>;
}
