export interface ClientReview {
  name: string;
  initials: string;
  avatarTone: 'plum' | 'rose' | 'olive';
  rating: number;
  locality: string;
  eventType: string;
  quote: string;
}

export const CLIENT_REVIEWS: readonly ClientReview[] = [
  {
    name: 'Rajesh Malhotra',
    initials: 'RM',
    avatarTone: 'plum',
    rating: 5,
    locality: 'Patel Nagar, Delhi',
    eventType: 'Wedding functions',
    quote:
      'Coordinated both our sangeet and wedding reception without any confusion at the gate. Their floor team handled guest arrivals calmly.'
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    avatarTone: 'rose',
    rating: 5,
    locality: 'Connaught Place, Delhi',
    eventType: 'Corporate event',
    quote:
      'Punctual, well-presented staff for our annual dealer meet. Every session started on time and registration moved smoothly.'
  },
  {
    name: 'Vikramaditya Singh',
    initials: 'VS',
    avatarTone: 'olive',
    rating: 5,
    locality: 'Vasant Kunj, Delhi',
    eventType: 'Event manpower',
    quote:
      'We already had our venue and decor locked in and only needed trained manpower for the evening. The crew reported early and knew their roles.'
  },
  {
    name: 'Neha Kapoor',
    initials: 'NK',
    avatarTone: 'plum',
    rating: 5,
    locality: 'Rajouri Garden, Delhi',
    eventType: 'Birthday celebration',
    quote:
      'Clear communication from the first phone call. They helped us plan the flow for a 90-guest family dinner so we could actually enjoy the evening.'
  },
  {
    name: 'Arvind Gupta',
    initials: 'AG',
    avatarTone: 'rose',
    rating: 4.8,
    locality: 'Karol Bagh, Delhi',
    eventType: 'Business event',
    quote:
      'Dependable support for our client networking evening. Setup was ready well before the first guest walked in.'
  },
  {
    name: 'Sunita Joshi',
    initials: 'SJ',
    avatarTone: 'olive',
    rating: 5,
    locality: 'Dwarka, Delhi',
    eventType: 'RWA activity',
    quote:
      'Our society’s cultural evening ran smoothly within the permitted park hours. Their team managed stage cues and resident seating neatly.'
  },
  {
    name: 'Rohit Verma',
    initials: 'RV',
    avatarTone: 'plum',
    rating: 4.9,
    locality: 'South Extension, Delhi',
    eventType: 'Promotional event',
    quote:
      'Briefed our on-ground promotional crew properly before the weekend activation. Good discipline throughout the eight-hour shift.'
  },
  {
    name: 'Meenakshi Iyer',
    initials: 'MI',
    avatarTone: 'rose',
    rating: 5,
    locality: 'Chanakyapuri, Delhi',
    eventType: 'Corporate conference',
    quote:
      'Quiet, courteous hospitality staff at our registration desk and auditorium doors. Everything felt organised without being intrusive.'
  },
  {
    name: 'Karan Sethi',
    initials: 'KS',
    avatarTone: 'olive',
    rating: 4.9,
    locality: 'Punjabi Bagh, Delhi',
    eventType: 'Wedding manpower',
    quote:
      'Booked ushers and backstage coordinators for two back-to-back family functions. Consistent team and straightforward coordination.'
  },
  {
    name: 'Anjali Deshmukh',
    initials: 'AD',
    avatarTone: 'plum',
    rating: 5,
    locality: 'Mayur Vihar, Delhi',
    eventType: 'RWA gathering',
    quote:
      'Practical planning advice from day one. They worked around our society’s layout and wrapped up the common area cleanly.'
  }
];
