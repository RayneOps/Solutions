import { Closing, Editorial, Hero, TextLink } from '../../components/editorial';
import { experiences, photos } from '../../lib/content';
import { enquiryPath, pageMeta } from '../../lib/site';

export const metadata = pageMeta('Experiences', 'Explore slow days on the coast, from the limestone bathhouse to private sailing and long-table dinners.', photos.beach);

export default function Experiences() {
  return <>
    <Hero photo={photos.beach} tag="Life on the coast" title={<>The days <em>are yours.</em></>} description="Follow your appetite, the sunlight or a path down to the sea." />
    <div className="wrap page-section experiences-list">
      {experiences.map((experience, index) => <Editorial key={experience.slug} id={experience.slug} photo={experience.image} tag={experience.details} title={experience.name} reverse={index % 2 === 1}>
        <p>{experience.text}</p><TextLink href={enquiryPath({ experience: experience.slug })}>Enquire about this experience</TextLink>
      </Editorial>)}
    </div>
    <Closing />
  </>;
}
