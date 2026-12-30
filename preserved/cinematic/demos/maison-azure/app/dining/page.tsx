import Link from 'next/link';
import { Closing, Editorial, Hero, SectionTitle, TextLink } from '../../components/editorial';
import { photos } from '../../lib/content';
import { enquiryPath, pageMeta } from '../../lib/site';

export const metadata = pageMeta('Dining at Luma', 'Discover Luma, Maison Azure’s fictional terrace restaurant, with a seasonal coastal menu and private dining.', photos.restaurant);

const menu = [
  ['Sea bream crudo', 'Blood orange, fennel pollen and early-harvest olive oil'],
  ['Charred artichokes', 'White bean purée, preserved lemon and wild oregano'],
  ['Ember-roasted sea bass', 'New potatoes, sea herbs and brown butter'],
  ['Olive oil cake', 'Roasted apricots and cultured cream'],
];

export default function Dining() {
  return <>
    <Hero photo={photos.restaurant} tag="The Maison Azure table" title={<>Dining at <em>Luma.</em></>} description="Seasonal cooking and a terrace that takes in the last of the light.">
      <Link className="button button-gold" href={enquiryPath({ experience: 'fine-dining' })}>Enquire about dining <span className="arrow-up" aria-hidden="true" /></Link>
    </Hero>
    <div className="wrap page-section">
      <Editorial photo={photos.crudo} tag="The signature table" title={<>The coast <em>on a plate.</em></>}>
        <p>At Luma, the table is set above the sea. The imagined menu takes its cues from Mediterranean kitchens, with bright citrus, charcoal-grilled fish and vegetables served at their best.</p>
      </Editorial>
      <section className="menu-section"><SectionTitle tag="The seasonal table" title="Menu highlights.">An illustrative menu for Luma, Maison Azure’s fictional restaurant.</SectionTitle>
        <dl>{menu.map(([dish, note]) => <div key={dish}><dt>{dish}</dt><dd>{note}</dd></div>)}</dl>
      </section>
      <Editorial photo={photos.privateDining} tag="Private dining" title={<>An evening <em>of your own.</em></>} reverse>
        <p>Settle into a candlelit table under the arches, or bring friends together in the olive grove. Tell us what you have in mind when you enquire.</p>
        <TextLink href={enquiryPath({ experience: 'private-dining' })}>Enquire about private dining</TextLink>
      </Editorial>
    </div>
    <Closing />
  </>;
}
