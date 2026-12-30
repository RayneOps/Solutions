import { DemoDisclosure } from "@/components/demo-disclosure";
import { demoAsset } from "../demo-paths";
import type { Metadata } from 'next';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope';
import './globals.css';
import { Header } from '../components/navigation';
import { Footer } from '../components/footer';
import { Reveals } from '../components/reveals';

const siteUrl = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  icons: { icon: demoAsset("/icon.png") },
  metadataBase: new URL(siteUrl),
  title: { default: 'Maison Azure | A Mediterranean Retreat', template: '%s | Maison Azure' },
  description: 'Discover an imagined Mediterranean retreat by RayneOps, with beautiful accommodation and thoughtful hospitality.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DemoDisclosure service="hospitality" /><div style={{ position: "relative" }}><Header /><main id="main">{children}</main></div><Footer /><Reveals /></body></html>;
}
