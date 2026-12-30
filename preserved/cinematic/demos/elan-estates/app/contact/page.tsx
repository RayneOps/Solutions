import { demoAsset } from "../../demo-paths";
import Image from "next/image";
import { EnquiryForm } from "../../components/enquiry-form";
import { Eyebrow } from "../../components/ui";
import { properties } from "../../lib/properties";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata("Enquire", "Try a private enquiry or viewing request with the ÉLAN Estates demonstration.", demoAsset("/images/interior.webp"));

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ property?: string | string[]; intent?: string | string[] }> }) {
  const { property, intent } = await searchParams;
  const selectedProperty = properties.find((item) => item.slug === property);
  const viewing = intent === "viewing";
  return <section className="section wrap contact-layout">
    <div className="contact-intro"><Eyebrow>Private Enquiries</Eyebrow><h1>Let’s <em>talk.</em></h1><p>{selectedProperty ? `Explore the ${viewing ? "viewing request" : "enquiry"} for ${selectedProperty.name}.` : "Ask about a residence, request a viewing, or tell us what you’d like to find in Dubai."}</p>
      <div className="contact-image"><Image src={demoAsset("/images/interior.webp")} alt="Warm limestone interior with a window overlooking a tree" fill sizes="(max-width: 840px) 94vw, 40vw" /></div>
    </div>
    <EnquiryForm key={`${selectedProperty?.slug ?? ""}-${viewing}`} property={selectedProperty?.slug ?? ""} viewing={viewing} />
  </section>;
}
