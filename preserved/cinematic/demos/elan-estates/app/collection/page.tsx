import { demoAsset } from "../../demo-paths";
import Image from "next/image";
import { CollectionFilters } from "../../components/collection-filters";
import { EnquiryBand, Eyebrow } from "../../components/ui";
import { pageMetadata } from "../../lib/metadata";
import { locations } from "../../lib/properties";

export const metadata = pageMetadata("The Collection", "Browse illustrative villas, penthouses and waterfront residences across Dubai.", demoAsset("/images/maree.webp"));

export default async function CollectionPage({ searchParams }: { searchParams: Promise<{ location?: string | string[] }> }) {
  const { location } = await searchParams;
  const initialLocation = locations.find((value) => value === location) ?? "";
  return <>
    <section className="sub-hero">
      <Image src={demoAsset("/images/maree.webp")} alt="Low-rise contemporary waterfront architecture" fill preload sizes="100vw" />
      <div className="sub-shade" />
      <div className="wrap sub-hero-copy"><Eyebrow>Dubai Residences</Eyebrow><h1>The <em>Collection.</em></h1><p>Explore illustrative homes across three of Dubai’s most distinctive addresses.</p></div>
    </section>
    <section className="section wrap collection-section" aria-labelledby="collection-heading"><h2 id="collection-heading" className="sr-only">Browse residences</h2><CollectionFilters key={initialLocation} initialLocation={initialLocation} /></section>
    <EnquiryBand />
  </>;
}
