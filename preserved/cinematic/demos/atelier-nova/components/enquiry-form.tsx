'use client';

import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { services } from '../data/services';
import { Arrow } from './visuals';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 120 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', maxLength: 40 },
  { name: 'location', label: 'Project location', type: 'text', autoComplete: 'off', maxLength: 160 },
  { name: 'type', label: 'Type of project', type: 'select', autoComplete: 'off', maxLength: 100 },
  { name: 'budget', label: 'Approximate budget', type: 'text', autoComplete: 'off', maxLength: 80 },
  { name: 'description', label: 'Project description', type: 'textarea', autoComplete: 'off', maxLength: 3000 },
] as const;

type Field = typeof fields[number]['name'];

const subscribeToHydration = () => () => {};

export function EnquiryForm({ projectType }: { projectType?: string }) {
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [success, setSuccess] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors: Partial<Record<Field, string>> = {};

    for (const field of fields) {
      const value = String(values.get(field.name) ?? '').trim();
      const control = form.elements.namedItem(field.name);
      if (!value && field.name !== 'budget') {
        nextErrors[field.name] = `${field.label} is required.`;
      } else if (field.name === 'email' && control instanceof HTMLInputElement && control.validity.typeMismatch) {
        nextErrors.email = 'Enter an email address in the format name@example.com.';
      } else if (field.name === 'phone' && (value.match(/\d/g)?.length ?? 0) < 6) {
        nextErrors.phone = 'Enter a phone number with at least six digits.';
      }
    }

    const firstInvalid = fields.find(({ name }) => nextErrors[name]);
    setErrors(nextErrors);
    setSuccess(!firstInvalid);
    if (firstInvalid) {
      const control = form.elements.namedItem(firstInvalid.name);
      if (control instanceof HTMLElement) control.focus();
    } else {
      status.current?.focus();
    }
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form className="enquiry-form" noValidate onSubmit={preview}>
      <p className="form-note" id="form-note">This demo validates your enquiry in the browser. It does not send or store it.</p>
      <noscript><p className="form-error">Enable JavaScript to use this demo form.</p></noscript>
      <fieldset disabled={!ready} aria-describedby="form-note">
        <legend className="sr-only">Project enquiry details</legend>
        <div className="form-grid">
          {fields.map((field) => {
            const optional = field.name === 'budget';
            const error = errors[field.name];
            const props = {
              id: `enquiry-${field.name}`,
              name: field.name,
              required: !optional,
              autoComplete: field.autoComplete,
              'aria-invalid': Boolean(error),
              'aria-describedby': error ? `error-${field.name}` : undefined,
              onChange: () => {
                if (error) setErrors((current) => ({ ...current, [field.name]: undefined }));
                if (success) setSuccess(false);
              },
            };
            return (
              <div key={field.name} className={field.type === 'textarea' ? 'form-field field-wide' : 'form-field'}>
                <label htmlFor={props.id}>{field.label}{optional && <span> (optional)</span>}</label>
                {field.type === 'select' ? (
                  <select {...props} defaultValue={services.some(({ title }) => title === projectType) ? projectType : ''}>
                    <option value="">Select a project type</option>
                    {services.map(({ id, title }) => <option key={id}>{title}</option>)}
                    <option>Other</option>
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea {...props} rows={5} maxLength={field.maxLength} />
                ) : (
                  <input {...props} type={field.type} maxLength={field.maxLength} />
                )}
                {error && <p className="field-error" id={`error-${field.name}`}>{error}</p>}
              </div>
            );
          })}
        </div>
        {hasErrors && <p className="form-error" role="alert">Please check the highlighted fields.</p>}
        <button className="button button-dark" type="submit">Validate Enquiry <Arrow diagonal /></button>
      </fieldset>
      <p className={success ? 'form-success' : 'sr-only'} role="status" tabIndex={-1} ref={status}>
        {success && 'Your enquiry is complete. This demo has not sent or stored your details.'}
      </p>
    </form>
  );
}
