import { demoPath } from "../../../demo-paths";
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Hero, SectionTitle, TextLink } from '../../../components/editorial';
import { StayCard } from '../../../components/stay-card';
import { Gallery } from '../../../components/gallery';
import { money, stays } from '../../../lib/content';
import { enquiryPath, pageMeta } from '../../../lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return stays.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const stay = stays.find((item) => item.slug === slug);
  return stay ? pageMeta(stay.name, stay.summary, stay.images[0]) : {};
}

export default async function StayDetail({ params }: Props) {
  const { slug } = await params;
  const stay = stays.find((item) => item.slug === slug);
  if (!stay) notFound();
  const related = stays.filter((item) => item.slug !== slug).slice(0, 2);
  const enquiry = enquiryPath({ stay: slug });
  return <>
    <Hero photo={stay.images[0]} tag={stay.type} title={stay.name} description={stay.summary}>
      <Link className="button button-gold" href={enquiry}>Enquire availability <span className="arrow-up" aria-hidden="true" /></Link>
    </Hero>
    <section className="wrap page-section">
      <div className="detail-intro">
        <div><TextLink href={demoPath("/stays")}>All stays</TextLink><SectionTitle tag="The accommodation" title="A closer look.">{stay.description}</SectionTitle></div>
        <aside className="detail-spec" aria-label="Room specifications">
          <dl><div><dt>Capacity</dt><dd>Up to {stay.guests} guests</dd></div><div><dt>Bedrooms</dt><dd>{stay.bedrooms}</dd></div><div><dt>Bed configuration</dt><dd>{stay.beds}</dd></div><div><dt>Floor area</dt><dd>{stay.area} m²</dd></div></dl>
          <p>From <strong>{money(stay.rate)}</strong> per night <small>(illustrative)</small></p>
          <Link className="button button-navy" href={enquiry}>Enquire about this stay <span className="arrow-up" aria-hidden="true" /></Link>
        </aside>
      </div>
      <Gallery images={stay.images} />
      <div className="detail-columns">
        <section><h2>Features &amp; amenities</h2><ul className="amenity-list">{[...stay.features, ...stay.amenities].map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>Dining your way</h2><p>{stay.dining}</p><TextLink href={demoPath("/dining")}>Explore dining</TextLink></section>
      </div>
    </section>
    <section className="wrap related"><SectionTitle tag="The collection" title="You may also like." /><div className="stay-grid">{related.map((item) => <StayCard key={item.slug} stay={item} />)}</div></section>
  </>;
}
