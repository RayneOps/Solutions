'use client';

import { useRouter } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import { nextDay, submitEnquiry, today, validateStay } from '../lib/enquiry';
import type { Enquiry, StayDates } from '../lib/enquiry';
import { stays } from '../lib/content';
import { enquiryPath } from '../lib/site';

const emptyDates = { checkIn: '', checkOut: '', guests: '2' };
const subscribe = () => () => {};
const initialMinimum = () => undefined;

function DateFields({ dates, errors, onChange, prefix }: {
  dates: StayDates; errors: Partial<Record<keyof StayDates, string>>;
  onChange: (key: keyof StayDates, value: string) => void; prefix: string;
}) {
  const minimum = useSyncExternalStore(subscribe, today, initialMinimum);
  return <>
    <div className="field"><label htmlFor={`${prefix}-checkIn-input`}>Check-in</label><input id={`${prefix}-checkIn-input`} type="date" name="checkIn" value={dates.checkIn} min={minimum} required onChange={(event) => onChange('checkIn', event.target.value)} aria-invalid={Boolean(errors.checkIn)} aria-describedby={errors.checkIn ? `${prefix}-checkIn` : undefined} />{errors.checkIn && <small className="field-error" id={`${prefix}-checkIn`}>{errors.checkIn}</small>}</div>
    <div className="field"><label htmlFor={`${prefix}-checkOut-input`}>Check-out</label><input id={`${prefix}-checkOut-input`} type="date" name="checkOut" value={dates.checkOut} min={nextDay(dates.checkIn) ?? minimum} required onChange={(event) => onChange('checkOut', event.target.value)} aria-invalid={Boolean(errors.checkOut)} aria-describedby={errors.checkOut ? `${prefix}-checkOut` : undefined} />{errors.checkOut && <small className="field-error" id={`${prefix}-checkOut`}>{errors.checkOut}</small>}</div>
    <div className="field"><label htmlFor={`${prefix}-guests-input`}>Guests</label><select id={`${prefix}-guests-input`} name="guests" value={dates.guests} onChange={(event) => onChange('guests', event.target.value)} aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? `${prefix}-guests` : undefined}>
      {!Array.from({ length: 8 }, (_, index) => String(index + 1)).includes(dates.guests) && <option value={dates.guests}>Select guests</option>}
      {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? 'guest' : 'guests'}</option>)}</select>{errors.guests && <small className="field-error" id={`${prefix}-guests`}>{errors.guests}</small>}</div>
  </>;
}

function focusFirstError(form: HTMLFormElement, errors: object) {
  requestAnimationFrame(() => {
    const fields = Array.from(form.elements).filter((field): field is HTMLInputElement | HTMLSelectElement => field instanceof HTMLInputElement || field instanceof HTMLSelectElement);
    fields.find((field) => Object.hasOwn(errors, field.name))?.focus();
  });
}

export function BookingBar() {
  const router = useRouter();
  const [dates, setDates] = useState<StayDates>(emptyDates);
  const [errors, setErrors] = useState<Partial<Record<keyof StayDates, string>>>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateStay(dates);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      focusFirstError(event.currentTarget, nextErrors);
      return;
    }
    router.push(enquiryPath(dates));
  }
  return <form className="booking-bar" aria-label="Plan your stay" onSubmit={submit} noValidate>
    <DateFields dates={dates} errors={errors} prefix="quick" onChange={(key, value) => { setDates({ ...dates, [key]: value }); setErrors({ ...errors, [key]: undefined }); }} />
    <button className="button button-gold" type="submit">Enquire availability <span className="arrow-up" aria-hidden="true" /></button>
  </form>;
}

export function EnquiryForm({ initial }: { initial: Partial<Enquiry> }) {
  const [values, setValues] = useState<Enquiry>({ ...emptyDates, name: '', email: '', phone: '', stay: '', requests: '', ...initial });
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'failure'>('idle');
  const [guestName, setGuestName] = useState('');
  const preferred = stays.find((stay) => stay.slug === values.stay);

  function change(key: keyof Enquiry, value: string) {
    setValues({ ...values, [key]: value });
    setErrors({ ...errors, [key]: undefined, ...(key === 'stay' ? { guests: undefined } : {}) });
    if (state !== 'idle') setState('idle');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const details = { ...values, name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), requests: values.requests.trim() };
    const problems: typeof errors = validateStay(details, preferred?.guests);
    if (!details.name) problems.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) problems.email = 'Enter a valid email address.';
    if (details.phone && (!/^\+?[\d\s().-]+$/.test(details.phone) || details.phone.replace(/\D/g, '').length < 7)) problems.phone = 'Enter a valid phone number, including the country code if applicable.';
    setErrors(problems);
    if (Object.keys(problems).length) {
      setState('idle');
      focusFirstError(form, problems);
      return;
    }
    setState('loading');
    try {
      const result = await submitEnquiry(details);
      setGuestName(result.guestName);
      setState('success');
    } catch {
      setState('failure');
    }
  }

  return <form className="enquiry-form" noValidate onSubmit={submit}>
    <div className="form-fields">
      {([{ key: 'name', label: 'Full name', type: 'text', auto: 'name' }, { key: 'email', label: 'Email', type: 'email', auto: 'email' }, { key: 'phone', label: 'Phone', type: 'tel', auto: 'tel' }] as const).map(({ key, label, type, auto }) =>
        <div className="field" key={key}><label htmlFor={`enquiry-${key}`}>{label} {key === 'phone' && <span className="optional">(optional)</span>}</label>
          <input id={`enquiry-${key}`} name={key} type={type} autoComplete={auto} required={key !== 'phone'} value={values[key]} maxLength={160} onChange={(event) => change(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined} />
          {errors[key] && <small className="field-error" id={`error-${key}`}>{errors[key]}</small>}
        </div>
      )}
      <DateFields dates={values} errors={errors} prefix="enquiry" onChange={change} />
      <div className="field field-wide"><label htmlFor="enquiry-stay">Accommodation preference</label><select id="enquiry-stay" name="stay" value={values.stay} onChange={(event) => change('stay', event.target.value)}><option value="">No preference</option>{stays.map((stay) => <option key={stay.slug} value={stay.slug}>{stay.name} · up to {stay.guests} guests</option>)}</select></div>
      <div className="field field-wide"><label htmlFor="enquiry-requests">Special requests <span className="optional">(optional)</span></label><textarea id="enquiry-requests" name="requests" rows={5} maxLength={1500} value={values.requests} onChange={(event) => change('requests', event.target.value)} /></div>
    </div>
    <button type="submit" className="button button-navy" disabled={state === 'loading' || state === 'success'}>{state === 'loading' ? 'Processing enquiry…' : 'Submit demo enquiry'} <span className="arrow-up" aria-hidden="true" /></button>
    {state === 'success' && <p className="form-feedback" role="status">Thank you, {guestName}. Your demonstration enquiry is complete. No request was sent and no reservation was made.</p>}
    {state === 'failure' && <p className="form-feedback form-failure" role="alert">We couldn’t process the demonstration enquiry. Please try again.</p>}
  </form>;
}
