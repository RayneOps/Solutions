export type StayDates = { checkIn: string; checkOut: string; guests: string };

export function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function validDate(value: unknown) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : undefined;
}

export function nextDay(value: string) {
  if (!validDate(value) || value === '9999-12-31') return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function validateStay({ checkIn, checkOut, guests }: StayDates, maxGuests = 8) {
  const errors: Partial<Record<keyof StayDates, string>> = {};
  if (!nextDay(checkIn) || checkIn < today()) errors.checkIn = 'Choose today or a future check-in date.';
  if (!validDate(checkOut) || !checkIn || checkOut <= checkIn) errors.checkOut = 'Choose a check-out date after check-in.';
  const count = Number(guests);
  if (!Number.isInteger(count) || count < 1 || count > maxGuests) {
    errors.guests = `Choose between 1 and ${maxGuests} guests for this stay.`;
  }
  return errors;
}

export type Enquiry = StayDates & { name: string; email: string; phone: string; stay: string; requests: string };

export async function submitEnquiry(enquiry: Enquiry) {
  // Replace this adapter with a secure service call when a booking engine or CRM is connected.
  return { mode: 'demonstration' as const, guestName: enquiry.name.split(/\s+/)[0] };
}
