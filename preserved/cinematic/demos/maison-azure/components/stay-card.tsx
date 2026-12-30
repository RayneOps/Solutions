import { demoPath } from "../demo-paths";
import Link from 'next/link';
import { stays, money } from '../lib/content';
import { enquiryPath } from '../lib/site';
import { Picture, TextLink } from './editorial';

export function StayCard({ stay }: { stay: typeof stays[number] }) {
  return <article className="stay-card">
    <Link href={demoPath(`/stays/${stay.slug}`)} className="stay-photo" aria-label={`Explore the ${stay.name}`}><Picture photo={stay.images[0]} sizes="(min-width: 1060px) 42vw, (min-width: 680px) 48vw, 100vw" /></Link>
    <div className="stay-body">
      <p className="eyebrow stay-type">{stay.type}</p>
      <h3><Link href={demoPath(`/stays/${stay.slug}`)}>{stay.name}</Link></h3>
      <p>{stay.summary}</p>
      <p className="stay-spec">{stay.guests} guests <span>·</span> {stay.bedrooms} {stay.bedrooms === 1 ? 'bedroom' : 'bedrooms'} <span>·</span> {stay.features.slice(0, 2).join(' · ')}</p>
      <p className="stay-rate">From <strong>{money(stay.rate)}</strong> / night <small>(illustrative)</small></p>
      <div className="stay-actions"><TextLink href={demoPath(`/stays/${stay.slug}`)}>View details</TextLink><TextLink href={enquiryPath({ stay: stay.slug })}>Enquire</TextLink></div>
    </div>
  </article>;
}
