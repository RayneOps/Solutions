import { Suspense } from "react";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { ConsentBanner } from "@/components/ConsentBanner";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#org`,
              name: SITE_NAME,
              url: SITE_URL,
              description:
                "An independent research initiative exploring how intelligent technology can help UAE real estate businesses.",
              founder: { "@type": "Person", name: "Usman" },
            },
            { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#org` } },
          ],
        }}
      />
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <ConsentBanner />
      <Suspense>
        <AnalyticsTracker />
      </Suspense>
    </>
  );
}
