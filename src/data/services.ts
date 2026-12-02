export type ServiceSlug =
  | 'weddings'
  | 'corporate-events'
  | 'business-events'
  | 'promotional-events'
  | 'birthday-parties'
  | 'rwa-activities';

export interface EventService {
  slug: ServiceSlug;
  name: string;
  briefLabel: string;
  homeDescription: string;
  pageTitle: string;
  metaDescription: string;
  intro: string;
  readyPrompts: readonly string[];
}

export const EVENT_SERVICES: readonly EventService[] = [
  {
    slug: 'weddings',
    name: 'Weddings',
    briefLabel: 'Weddings',
    homeDescription: 'Ceremonies and celebrations',
    pageTitle: 'Wedding Planning in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Discuss wedding ceremonies and functions in Delhi with Smart Event Management & Manpower Service. Call 070111 37842.',
    intro:
      'A wedding often spans more than one function, sometimes across different venues or on consecutive days. When you get in touch, start by naming the functions you want to discuss first and whether each venue is already booked.',
    readyPrompts: [
      'Which wedding functions you are planning first',
      'The venue or Delhi locality for each function, if decided',
      'Preferred dates or the month you have in mind',
      'Approximate guest estimates per occasion'
    ]
  },
  {
    slug: 'corporate-events',
    name: 'Corporate events',
    briefLabel: 'Corporate events',
    homeDescription: 'Company gatherings and programmes',
    pageTitle: 'Corporate Events in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Plan company gatherings and corporate programmes in Delhi with Smart Event Management & Manpower Service. Call 070111 37842.',
    intro:
      'For an office gathering, annual meet or company programme, the schedule shapes everything on site. Sharing when guests arrive, when sessions start and when the venue opens for setup helps the team plan the right support.',
    readyPrompts: [
      'An outline of the company programme or agenda',
      'Guest arrival times and when the space needs to be ready',
      'Venue access details and office or hotel location',
      'Expected attendance and session timings'
    ]
  },
  {
    slug: 'business-events',
    name: 'Business events',
    briefLabel: 'Business events',
    homeDescription: 'Meetings, presentations and networking',
    pageTitle: 'Business Events in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Coordinate business meetings, presentations and networking gatherings in Delhi. Call 070111 37842.',
    intro:
      'A client presentation, leadership meeting and networking evening each require a different pace and room flow. Tell the team what people are coming together to do so the planning conversation starts from the purpose of the room.',
    readyPrompts: [
      'The purpose of the gathering and overall format',
      'Room arrangement needs for presentations or networking',
      'Estimated attendance and guest profile',
      'Any fixed start, break or wrap-up timings'
    ]
  },
  {
    slug: 'promotional-events',
    name: 'Promotional events',
    briefLabel: 'Promotional events',
    homeDescription: 'On-ground brand activities',
    pageTitle: 'Promotional Events in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Plan on-ground promotional activities in Delhi with Smart Event Management & Manpower Service. Call 070111 37842.',
    intro:
      'Promotional work depends heavily on where it is taking place and how long the activity runs each day. A single-venue activation and a multi-site schedule require different coordination, so locations and operating hours are the best place to begin.',
    readyPrompts: [
      'The site or list of locations across Delhi',
      'The public-facing activity visitors will take part in',
      'Daily operating hours and setup windows',
      'How many people you need on the ground'
    ]
  },
  {
    slug: 'birthday-parties',
    name: 'Birthday parties',
    briefLabel: 'Birthday parties',
    homeDescription: 'Personal celebrations',
    pageTitle: 'Birthday Parties in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Discuss birthday celebrations in Delhi with Smart Event Management & Manpower Service. Call 070111 37842.',
    intro:
      'Every birthday gathering is shaped by who is attending and where it is hosted, whether at home, a society lawn or a booked hall. Share the guest mix, the space and which parts of the day you want help coordinating.',
    readyPrompts: [
      'The guest mix and approximate number of people',
      'Whether the celebration is at home or at a booked venue',
      'The date or weekend you are considering',
      'The specific parts of the gathering you want help with'
    ]
  },
  {
    slug: 'rwa-activities',
    name: 'RWA activities',
    briefLabel: 'RWA activities',
    homeDescription: 'Residents’ gatherings',
    pageTitle: 'RWA Activities in Delhi | Smart Event Management & Manpower Service',
    metaDescription:
      'Plan Residents’ Welfare Association (RWA) gatherings and community activities in Delhi. Call 070111 37842.',
    intro:
      'For a Residents’ Welfare Association (RWA) gathering, the shared society space and permitted hours set the boundaries for the day. Mentioning the locality and any society rules early keeps planning practical from the first call.',
    readyPrompts: [
      'The society locality in Delhi',
      'The shared park, community hall or common area being used',
      'Permitted timings and setup windows',
      'The community activity format you are organising'
    ]
  }
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, EventService> = Object.fromEntries(
  EVENT_SERVICES.map((item) => [item.slug, item])
) as Record<ServiceSlug, EventService>;

export function isServiceSlug(value: string | null | undefined): value is ServiceSlug {
  return Boolean(value && value in SERVICE_BY_SLUG);
}
