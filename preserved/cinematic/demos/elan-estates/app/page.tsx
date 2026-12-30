import { demoAsset, demoPath } from "../demo-paths";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Action, EnquiryBand, Eyebrow } from "../components/ui";
import { PropertyCard } from "../components/property-card";
import { properties, propertyPath } from "../lib/properties";

const neighbourhoods = [
  { name: "Palm Jumeirah", image: demoAsset("/images/coast.webp"), alt: "Palms lining a beachfront road along the Dubai coast", text: "Private beachfront living along the Gulf." },
  { name: "Downtown Dubai", image: demoAsset("/images/observatory-terrace.webp"), alt: "Burj Khalifa at the centre of the Downtown Dubai skyline", text: "The city’s cultural centre at your doorstep." },
  { name: "Jumeira Bay Island", image: demoAsset("/images/maree.webp"), alt: "Low-rise residences on a sheltered Dubai marina", text: "A quieter pace within reach of the city." },
];

export default function HomePage() {
  return <>
    <section className="home-hero" aria-labelledby="hero-title">
      <Image src={demoAsset("/images/hero.webp")} alt="A modern Dubai waterfront villa and infinity pool at blue hour" fill preload sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Eyebrow>Dubai, United Arab Emirates</Eyebrow>
          <h1 id="hero-title">A Different Perspective<br className="desktop-break" /> on <em>Exceptional Living.</em></h1>
          <p className="hero-description">A curated collection of Dubai’s most distinctive residences, where architecture, place and the art of living come together.</p>
          <div className="hero-actions">
            <Action href={demoPath("/collection")}>Explore Residences</Action>
            <Action href="#featured" variant="outline">Discover Our Collection</Action>
          </div>
        </div>
        <div className="hero-foot">
          <a href="#featured" className="scroll-link"><span><ArrowDown size={15} aria-hidden /></span>Scroll to explore</a>
          <Link href={demoPath("/residences/the-palm-house")} className="hero-credit"><span>The Palm House</span><small>Palm Jumeirah, Dubai</small></Link>
        </div>
      </div>
    </section>

    <section id="featured" className="section wrap">
      <div className="section-heading" data-reveal>
        <div><Eyebrow>The Collection</Eyebrow><h2>Featured Residences</h2></div>
        <Action href={demoPath("/collection")} variant="text">View all properties</Action>
      </div>
      <div className="property-grid" data-reveal>{properties.map((property) => <PropertyCard key={property.slug} property={property} />)}</div>
    </section>

    <section id="developments" className="section signature">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div><Eyebrow>Signature Developments</Eyebrow><h2>Architecture shaped<br /> by <em>its surroundings.</em></h2></div>
          <p className="section-aside">From the fronds of Palm Jumeirah to the heart of Downtown, each development begins with the qualities of its location.</p>
        </div>
        <div className="development-grid" data-reveal>
          {[properties[0], properties[1]].map((property) => <Link className="development-tile media-tile" href={propertyPath(property)} key={property.slug}>
            <Image src={property.photos[1].src} alt={property.photos[1].alt} fill sizes="(max-width: 700px) 94vw, 48vw" />
            <div className="tile-copy"><p>{property.location}</p><h3>{property.development}</h3></div>
            <span className="tile-arrow"><ArrowUpRight size={22} aria-hidden /></span>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="section wrap editorial-split" data-reveal>
      <div className="editorial-image"><Image src={demoAsset("/images/stair.webp")} alt="Sculptural curved travertine staircase in warm natural light" fill sizes="(max-width: 760px) 94vw, 48vw" /></div>
      <div className="editorial-copy"><Eyebrow>Our Philosophy</Eyebrow><h2>Good design is felt <em>every day.</em></h2><p>We look for the qualities that only become apparent when you spend time in a home. The way a room holds the morning light. The feel of stone underfoot. A terrace you use as often as your living room.</p><Action href={demoPath("/about")} variant="text">Discover our story</Action></div>
    </section>

    <section className="section neighbourhood-section">
      <div className="wrap">
        <div className="section-heading" data-reveal><div><Eyebrow>The Dubai Edit</Eyebrow><h2>Find your <em>neighbourhood.</em></h2></div><p className="section-aside">Three addresses, three ways to live in Dubai.</p></div>
        <div className="neighbourhood-grid" data-reveal>{neighbourhoods.map((neighbourhood) => <Link className="neighbourhood-card" href={demoPath(`/collection?location=${encodeURIComponent(neighbourhood.name)}`)} key={neighbourhood.name}>
          <div className="neighbourhood-image"><Image src={neighbourhood.image} alt={neighbourhood.alt} fill sizes="(max-width: 600px) 94vw, 32vw" /></div>
          <div><h3>{neighbourhood.name}</h3><ArrowUpRight aria-hidden size={19} /></div><p>{neighbourhood.text}</p>
        </Link>)}</div>
      </div>
    </section>
    <EnquiryBand />
  </>;
}
