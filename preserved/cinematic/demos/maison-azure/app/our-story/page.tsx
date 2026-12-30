import { demoPath } from "../../demo-paths";
import { Closing, Editorial, Hero, SectionTitle, TextLink } from '../../components/editorial';
import { photos } from '../../lib/content';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta('Our Story', 'Read the story behind Maison Azure, an imagined Mediterranean house shaped by its setting and by warm, thoughtful hospitality.', photos.gardenCourt);

export default function Story() {
  return <>
    <Hero photo={photos.gardenCourt} tag="Our story" title={<>A sense <em>of place.</em></>} description="An imagined house by the Mediterranean, shaped by the way a good stay should feel." />
    <section className="wrap story-intro"><SectionTitle tag="The Maison Azure philosophy" title={<>Give the day <em>some room.</em></>}>Maison Azure began with an idea for a house where the best part of the day could be breakfast in the garden, the walk down to the cove or another half hour on the terrace. Architecture, food and thoughtful service make room for all of it.</SectionTitle></section>
    <div className="wrap page-section story-features">
      <Editorial photo={photos.suiteBath} tag="Design inspiration" title={<>Borrowed <em>from the coast.</em></>}>
        <p>The palette comes from the landscape. Limestone reflects the sun, linen softens a room, and timber weathers in the sea air. Arches and deep-set windows frame the things worth looking at.</p>
      </Editorial>
      <Editorial photo={photos.grove} tag="How we host" title={<>Warmth in <em>the details.</em></>} reverse>
        <p>A thoughtful welcome, meals that follow the season, and time to explore at your own pace. The house is imagined around the small, practical gestures that help guests settle in.</p>
        <TextLink href={demoPath("/experiences")}>Discover the experiences</TextLink>
      </Editorial>
    </div>
    <Closing />
  </>;
}
