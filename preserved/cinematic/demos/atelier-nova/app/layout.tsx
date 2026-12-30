import { DemoDisclosure } from "@/components/demo-disclosure";
import { demoAsset } from "../demo-paths";
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Footer, Navigation } from '../components/navigation';
import { Reveals } from '../components/reveals';
import { studioName } from '../data/metadata';
import './globals.css';

const instrument = localFont({
  variable: '--font-instrument',
  display: 'swap',
  src: [
    { path: '../fonts/instrument-serif.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
});

const dmSans = localFont({
  variable: '--font-dm-sans',
  display: 'swap',
  src: '../fonts/dm-sans.woff2',
  weight: '400 700',
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  icons: { icon: demoAsset("/icon.png") },
  metadataBase: new URL(process.env.SITE_URL || (productionHost ? `https://${productionHost}` : 'http://localhost:3000')),
  title: { default: studioName, template: `%s | ${studioName}` },
  description: 'An independent architecture and interiors studio. Explore ATELIER NOVA’s fictional project concepts.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${dmSans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <DemoDisclosure service="architecture" />
        <Navigation />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <Reveals />
      </body>
    </html>
  );
}
