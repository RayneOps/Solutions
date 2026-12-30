import { demoAsset, demoPath } from "../../../demo-paths";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Gallery } from "../../../components/gallery";
import { Action, Eyebrow } from "../../../components/ui";
import { formatPrice, properties } from "../../../lib/properties";
import { pageMetadata } from "../../../lib/metadata";

type RouteProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return properties.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);
  if (!property) notFound();
  return pageMetadata(property.name, `${property.short} An illustrative residence by ÉLAN Estates.`, property.photos[0].src);
}

export default async function ResidencePage({ params }: RouteProps) {
  const { slug } = await params;
  const property = properties.find((item) => item.slug === slug);
  if (!property) notFound();
  const [photo] = property.photos;
  const facts = [
    { label: "Property type", value: property.type },
    { label: "Bedrooms", value: property.bedrooms },
    { label: "Bathrooms", value: property.bathrooms },
    { label: "Interior area", value: `${property.area.toLocaleString("en-AE")} sq ft` },
  ];
  const contact = demoPath(`/contact?property=${property.slug}`);
  return <>
    <section className={`sub-hero residence-hero residence-${slug}`}>
      <Image src={slug === "the-palm-house" ? demoAsset("/images/hero.webp") : photo.src} alt={slug === "the-palm-house" ? "Waterfront villa with illuminated glass and an infinity pool" : photo.alt} fill preload sizes="100vw" />
      <div className="sub-shade" />
      <div className="wrap sub-hero-copy">
        <Link className="breadcrumb" href={demoPath("/collection")}><ArrowLeft size={16} aria-hidden /> The Collection</Link>
        <Eyebrow>{property.location}, Dubai</Eyebrow><h1>{property.name}</h1>
        <p>Illustrative starting price · {formatPrice(property.price)}</p>
      </div>
    </section>
    <section className="section wrap overview" data-reveal>
      <div><Eyebrow>The Residence</Eyebrow><h2>{property.headline}</h2><p>{property.overview}</p><Action href={contact}>Enquire about this residence</Action></div>
      <dl className="specs">{facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <section className="section residence-gallery"><div className="wrap">
      <div className="section-heading" data-reveal><div><Eyebrow>Gallery</Eyebrow><h2>Inside {property.name.replace(/^The /, "the ")}.</h2></div></div>
      <Gallery name={property.name} photos={property.photos} />
    </div></section>
    <section className="section wrap detail-grid" data-reveal>
      <div><Eyebrow>Floor Plan</Eyebrow><h2>The layout.</h2><p>{property.plan}</p>
        <a className="plan-link" href={demoAsset(`/images/${slug}-plan.webp`)} target="_blank" rel="noreferrer">
          <Image src={demoAsset(`/images/${slug}-plan.webp`)} alt={`Illustrative architectural diagram for ${property.name}. ${property.plan}`} width={1100} height={680} sizes="(max-width: 760px) 94vw, 49vw" />
          <span>Open full-size floor plan <ArrowUpRight size={17} aria-hidden /></span>
        </a>
      </div>
      <div><Eyebrow>Amenities</Eyebrow><h2>At home.</h2><ul className="amenities">{property.amenities.map((amenity) => <li key={amenity}><Check aria-hidden size={16} />{amenity}</li>)}</ul></div>
    </section>
    <section className="section detail-context"><div className="wrap detail-grid" data-reveal>
      <div><Eyebrow>The Neighbourhood</Eyebrow><h2>{property.location}</h2><p>{property.neighbourhood}</p><Action href={demoPath(`/collection?location=${encodeURIComponent(property.location)}`)} variant="text">Browse this neighbourhood</Action></div>
      <div><Eyebrow>The Development</Eyebrow><h2>{property.development}</h2><p>{property.project}</p><p className="demo-note">This residence and development are fictional. Pricing and availability are illustrative.</p></div>
    </div></section>
    <section className="enquiry-band"><div className="wrap enquiry-content" data-reveal>
      <Eyebrow>Private Viewings</Eyebrow><h2>Picture yourself here.</h2><p>Try the viewing request for {property.name}.</p><Action href={`${contact}&intent=viewing`}>Request a viewing</Action>
    </div></section>
  </>;
}
