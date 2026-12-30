import { demoPath } from "../../demo-paths";
import { EnquiryForm } from '../../components/booking';
import { Hero, SectionTitle, TextLink } from '../../components/editorial';
import { experiences, photos, stays } from '../../lib/content';
import { validDate } from '../../lib/enquiry';
import { pageMeta } from '../../lib/site';

export const metadata = pageMeta('Contact & Booking Enquiries', 'Plan an illustrative Maison Azure stay or experience with the RayneOps demonstration enquiry form.', photos.privateDining);

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Contact({ searchParams }: Props) {
  const query = await searchParams;
  const experience = experiences.find((item) => item.slug === query.experience);
  const stay = stays.find((item) => item.slug === query.stay);
  const initial = {
    checkIn: validDate(query.checkIn) ?? '',
    checkOut: validDate(query.checkOut) ?? '',
    guests: typeof query.guests === 'string' && /^[1-8]$/.test(query.guests) ? query.guests : '2',
    stay: stay?.slug ?? '',
    requests: experience ? `I’m interested in ${experience.name}.` : '',
  };
  return <>
    <Hero photo={photos.privateDining} tag="Contact & reservations" title={<>Plan your <em>stay.</em></>} description="Tell us about the Maison Azure stay or experience you have in mind." />
    <section className="wrap page-section contact-layout">
      <div className="contact-intro"><SectionTitle tag="Booking enquiry" title="A few details.">Share your dates, who’s coming and anything you’d like us to know.</SectionTitle><p className="contact-note">This is a demonstration enquiry. No message is sent, no live availability is checked, and no reservation is made.</p><TextLink href={demoPath("/stays")}>Browse accommodation</TextLink></div>
      <EnquiryForm key={JSON.stringify(initial)} initial={initial} />
    </section>
  </>;
}
