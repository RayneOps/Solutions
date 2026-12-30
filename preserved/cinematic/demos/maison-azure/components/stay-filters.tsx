'use client';

import { useState } from 'react';
import { stays, stayTypes, amenities } from '../lib/content';
import { StayCard } from './stay-card';

export function StayFilters() {
  const [type, setType] = useState('');
  const [guests, setGuests] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const matches = stays.filter((stay) => (!type || stay.type === type) && stay.guests >= Number(guests) && selected.every((feature) => stay.features.some((item) => item === feature)));
  function reset() { setType(''); setGuests(''); setSelected([]); }
  return <>
    <div className="filters">
      <div className="field"><label htmlFor="stay-type">Accommodation type</label><select id="stay-type" value={type} onChange={(event) => setType(event.target.value)}><option value="">All types</option>{stayTypes.map((option) => <option key={option}>{option}</option>)}</select></div>
      <div className="field"><label htmlFor="stay-guests">Guests</label><select id="stay-guests" value={guests} onChange={(event) => setGuests(event.target.value)}><option value="">Any group size</option>{Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count}</option>)}</select></div>
      <fieldset><legend>Features &amp; amenities</legend><div className="filter-chips">
        {amenities.map((amenity) => <button key={amenity} type="button" aria-pressed={selected.includes(amenity)} onClick={() => setSelected((items) => items.includes(amenity) ? items.filter((item) => item !== amenity) : [...items, amenity])}>{amenity}</button>)}
      </div></fieldset>
    </div>
    <div className="results-line"><p aria-live="polite">{matches.length} {matches.length === 1 ? 'stay' : 'stays'}</p>{Boolean(type || guests || selected.length) && <button className="plain-button" onClick={reset}>Clear filters</button>}</div>
    {matches.length ? <div className="stay-grid">{matches.map((stay) => <StayCard key={stay.slug} stay={stay} />)}</div> : <p className="empty">No stays match those filters. Try a different group size or feature.</p>}
  </>;
}
