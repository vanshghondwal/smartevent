export type NeedType = 'event' | 'manpower' | 'both';

export interface EnquiryFields {
  name: string;
  needType: NeedType;
  eventType: string;
  eventDate: string;
  location: string;
  guests: string;
  peopleRequired: string;
  workTimings: string;
  notes: string;
}

export interface EnquiryErrors {
  name?: string;
  guests?: string;
  peopleRequired?: string;
  notes?: string;
}

export function isPositiveWholeNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^\d+$/.test(trimmed) && Number(trimmed) >= 1;
}

export function validateEnquiry(fields: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const showEvent = fields.needType === 'event' || fields.needType === 'both';
  const showManpower = fields.needType === 'manpower' || fields.needType === 'both';

  if (!fields.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (showEvent && !isPositiveWholeNumber(fields.guests)) {
    errors.guests = 'Enter a positive whole number for approximate guests.';
  }

  if (showManpower && !isPositiveWholeNumber(fields.peopleRequired)) {
    errors.peopleRequired = 'Enter a positive whole number for people required.';
  }

  if (fields.notes.length > 600) {
    errors.notes = 'Keep additional notes within 600 characters.';
  }

  return errors;
}

const MONTHS_IN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export function formatIndianDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = MONTHS_IN[monthIdx];
  if (!monthName || day < 1 || day > 31) return trimmed;
  return `${day} ${monthName} ${year}`;
}

export function formatWhatsAppEnquiry(fields: EnquiryFields): string {
  const name = fields.name.trim();
  const showEvent = fields.needType === 'event' || fields.needType === 'both';
  const showManpower = fields.needType === 'manpower' || fields.needType === 'both';

  let introVerb = 'event planning';
  if (fields.needType === 'manpower') {
    introVerb = 'event manpower';
  } else if (fields.needType === 'both') {
    introVerb = 'event planning and manpower';
  }

  const lines: string[] = [
    'Hello Smart Event Management & Manpower Service,',
    '',
    `I’m ${name}. I’d like to discuss ${introVerb}.`
  ];

  const details: string[] = [];

  if (showEvent && fields.eventType.trim()) {
    details.push(`Event: ${fields.eventType.trim()}`);
  }
  if (fields.eventDate.trim()) {
    details.push(`Date: ${formatIndianDate(fields.eventDate)}`);
  }
  if (fields.location.trim()) {
    details.push(`Location: ${fields.location.trim()}`);
  }
  if (showEvent && fields.guests.trim()) {
    details.push(`Approximate guests: ${fields.guests.trim()}`);
  }
  if (showManpower && fields.peopleRequired.trim()) {
    details.push(`People required: ${fields.peopleRequired.trim()}`);
  }
  if (showManpower && fields.workTimings.trim()) {
    details.push(`Work and timings: ${fields.workTimings.trim()}`);
  }
  if (fields.notes.trim()) {
    details.push(`Notes: ${fields.notes.trim()}`);
  }

  if (details.length > 0) {
    lines.push('', ...details);
  }

  lines.push('', 'Please let me know what other details you need.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, recipientDigits: string): string {
  const encoded = encodeURIComponent(message);
  const cleanDigits = recipientDigits.replace(/\D/g, '');
  if (cleanDigits) {
    return `https://wa.me/${cleanDigits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
