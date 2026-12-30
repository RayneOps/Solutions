import { Closing, Hero, SectionTitle } from '../../components/editorial';
import { StayFilters } from '../../components/stay-filters';
import { photos } from '../../lib/content';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta('Our Stays', 'Explore four distinctly different Mediterranean stays, from an oceanfront suite to a private hillside villa.', photos.villa);

export default function Stays() {
  return <>
    <Hero photo={photos.villa} tag="The collection" title={<>Our <em>Stays.</em></>} description="Find your own way to live by the sea." />
    <section className="wrap page-section">
      <SectionTitle tag="Find your stay" title="Room to make it yours.">Explore a suite for two or a residence for the whole family. Pricing and availability are illustrative.</SectionTitle>
      <StayFilters />
    </section>
    <Closing />
  </>;
}
