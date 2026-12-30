import { demoPath } from "../demo-paths";
import Link from 'next/link';
import { BookingBar } from '../components/booking';
import { Closing, Editorial, Hero, Picture, SectionTitle, TextLink } from '../components/editorial';
import { StayCard } from '../components/stay-card';
import { photos, stays } from '../lib/content';
import { pageMeta } from '../lib/site';

export const metadata = pageMeta('A Mediterranean Retreat', 'Stay somewhere extraordinary. Explore the suites, villas and coast of Maison Azure, an imagined Mediterranean retreat by RayneOps.');

export default function Home() {
  return <>
    <Hero photo={photos.hero} tag="A Mediterranean retreat" title={<>Stay Somewhere<br /><em>Extraordinary.</em></>} description="A collection of exceptional stays shaped by the sea, considered design and the warmth of true hospitality." home>
      <div className="hero-actions"><Link className="button button-gold" href={demoPath("/stays")}>Explore our stays <span className="arrow-up" aria-hidden="true" /></Link><Link className="button button-outline" href="#discover">Discover Maison Azure <span aria-hidden="true">↓</span></Link></div>
    </Hero>
    <BookingBar />
    <section className="intro wrap" id="discover">
      <div className="intro-ornament" aria-hidden="true">✧</div>
      <SectionTitle tag="Welcome to Maison Azure" title={<>The good life, <em>by the sea.</em></>}>On a quiet stretch of Mediterranean coast, limestone walls hold the warmth of the sun, olive trees shade the terraces, and the sea is never far from view.</SectionTitle>
      <TextLink href={demoPath("/our-story")}>Get to know us</TextLink>
    </section>
    <section className="wrap home-stays">
      <div className="section-top"><SectionTitle tag="The collection" title={<>A place to <em>call yours.</em></>} /><TextLink href={demoPath("/stays")}>View all stays</TextLink></div>
      <div className="stay-grid">{stays.slice(0, 2).map((stay) => <StayCard key={stay.slug} stay={stay} />)}</div>
    </section>
    <div className="editorial-band">
      <Editorial photo={photos.restaurant} tag="Luma · Dining" title={<>A table worth <em>lingering at.</em></>}>
        <p>Lunch in the shade, crudo dressed with citrus, and a final glass as the light goes down. At Luma, the menu follows the coast.</p><TextLink href={demoPath("/dining")}>Explore dining</TextLink>
      </Editorial>
      <Editorial photo={photos.spa} tag="The Bathhouse · Wellness" title={<>An hour <em>to yourself.</em></>} reverse>
        <p>Warm stone, still water and a slower pace. Make time for a thermal ritual or a quiet afternoon by the pool.</p><TextLink href={demoPath("/experiences#wellness")}>Discover wellness</TextLink>
      </Editorial>
    </div>
    <section className="wrap experience-home">
      <div className="section-top"><SectionTitle tag="Beyond your room" title={<>Follow the <em>coast.</em></>} /><TextLink href={demoPath("/experiences")}>All experiences</TextLink></div>
      <div className="experience-tiles">
        {[{ photo: photos.beach, title: 'Swim the cove', anchor: 'beach' }, { photo: photos.village, title: 'Explore the hill towns', anchor: 'culture' }, { photo: photos.sailing, title: 'Take to the water', anchor: 'sailing' }].map(({ photo, title, anchor }) => <Link href={demoPath(`/experiences#${anchor}`)} className="experience-tile" key={anchor}><Picture photo={photo} sizes="(min-width: 760px) 33vw, 90vw" /><div><h3>{title}</h3><span className="arrow-up" aria-hidden="true" /></div></Link>)}
      </div>
    </section>
    <Editorial photo={photos.gardenCourt} tag="Our story" title={<>Hospitality with <em>a sense of place.</em></>}>
      <p>Rooms that make the most of the morning light, gardens planted for scent, and the freedom to spend the day as you like. These are the details that shape Maison Azure.</p><TextLink href={demoPath("/our-story")}>Read our story</TextLink>
    </Editorial>
    <section className="wrap home-gallery">
      <div className="section-top"><SectionTitle tag="The gallery" title={<>A closer <em>look.</em></>} /><TextLink href={demoPath("/gallery")}>Explore the gallery</TextLink></div>
      <div className="gallery-strip">{[photos.garden, photos.crudo, photos.grove].map((photo) => <Link key={photo.file} href={demoPath("/gallery")} aria-label={`See ${photo.title} in the gallery`}><Picture photo={photo} sizes="(min-width: 760px) 33vw, 75vw" /></Link>)}</div>
    </section>
    <Closing />
  </>;
}
