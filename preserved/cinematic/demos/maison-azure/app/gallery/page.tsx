import { Closing, Hero, SectionTitle } from '../../components/editorial';
import { Gallery } from '../../components/gallery';
import { gallery, photos } from '../../lib/content';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta('Gallery', 'Step inside Maison Azure through images of coastal architecture, suites, dining, wellness and Mediterranean landscapes.', photos.hero);

export default function GalleryPage() {
  return <>
    <Hero photo={photos.hero} tag="Through the lens" title={<>A closer <em>look.</em></>} description="Fragments of life at Maison Azure, from the first light to the last swim." />
    <section className="wrap page-section">
      <SectionTitle tag="The gallery" title="Scenes from the coast." />
      <Gallery images={gallery} filterable />
    </section>
    <Closing />
  </>;
}
