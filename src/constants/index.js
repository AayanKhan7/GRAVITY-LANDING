// ============================================
// GRAVITY 2K26 - CONSTANTS & EVENT DATA
// All PPT data, pricing, rules, and dates
// ============================================

export const EVENT_DATES = {
  registrationStart: '2026-01-20',
  registrationEnd: '2026-02-28',
  eventDate: '2026-03-15',
  venue: 'Your Campus / Venue Name',
};

export const EVENTS = [
  {
    id: 1,
    name: 'Pitch Perfect',
    type: 'Business Plan',
    description: 'Pitch your innovative startup idea to a panel of investors and industry experts.',
    prizePool: 100000,
    teamSize: '2-5 members',
    rules: [
      'Teams can have 2-5 members',
      'Presentation should be 5-7 minutes',
      'Each team gets 2 minutes for Q&A',
      'Original ideas only',
    ],
  },
  {
    id: 2,
    name: 'Nexus',
    type: 'Coding',
    description: 'Solve complex algorithmic problems and compete for the top spot.',
    prizePool: 80000,
    teamSize: '1-3 members',
    rules: [
      'Solo or team of max 3 members',
      '2-hour duration',
      'All programming languages allowed',
      'Internet access not permitted',
    ],
  },
  {
    id: 3,
    name: 'Stellar Design',
    type: 'Design',
    description: 'Create stunning UI/UX designs inspired by the Star Wars universe.',
    prizePool: 50000,
    teamSize: '1-2 members',
    rules: [
      'Solo or duo participation',
      'Adobe/Figma tools allowed',
      'Theme: Star Wars inspired',
      'Submission in PDF format',
    ],
  },
  {
    id: 4,
    name: 'Gravity Games',
    type: 'Gaming',
    description: 'Compete in physics-based gaming challenges and arcade tournaments.',
    prizePool: 60000,
    teamSize: '1-4 members',
    rules: [
      'Tournament bracket format',
      'Best of 3 rounds',
      'Fair play rules enforced',
      'Tournament on-site',
    ],
  },
];

export const SPONSORS = [
  {
    id: 1,
    name: 'Tech Corp',
    logo: '/sponsors/techcorp.png',
    tier: 'Platinum',
  },
  {
    id: 2,
    name: 'Stellar Networks',
    logo: '/sponsors/stellar.png',
    tier: 'Gold',
  },
  {
    id: 3,
    name: 'Gravity Labs',
    logo: '/sponsors/gravitylab.png',
    tier: 'Gold',
  },
  {
    id: 4,
    name: 'Digital Horizons',
    logo: '/sponsors/horizons.png',
    tier: 'Silver',
  },
];

export const RULES = {
  general: [
    'All participants must have a valid college ID',
    'Respect all event organizers and volunteers',
    'No disruptive behavior allowed',
    'Plagiarism will lead to immediate disqualification',
    'Winners will be announced at the closing ceremony',
  ],
  conduct: [
    'Fair play is mandatory',
    'No unauthorized external assistance',
    'Use only provided resources unless stated otherwise',
    'Judges\' decisions are final and binding',
  ],
};

export const PRICING = {
  individual: 299,
  team: 799,
  earlyBird: 0.15, // 15% discount
  groupDiscount: {
    '5+': 0.10,
    '10+': 0.20,
  },
};

export const SOCIAL_MEDIA = {
  instagram: 'https://instagram.com/gravity2k26',
  twitter: 'https://twitter.com/gravity2k26',
  linkedin: 'https://linkedin.com/company/gravity2k26',
  discord: 'https://discord.gg/gravity2k26',
};

export const FAQ = [
  {
    question: 'Can I participate solo?',
    answer: 'Yes, most events allow solo participation. Check individual event rules for team size.',
  },
  {
    question: 'When are registrations open?',
    answer: `Registrations open on ${EVENT_DATES.registrationStart} and close on ${EVENT_DATES.registrationEnd}.`,
  },
  {
    question: 'Is there an entry fee?',
    answer: `Yes, individual registration is ₹${PRICING.individual}. Group discounts available.`,
  },
  {
    question: 'Will there be accommodation?',
    answer: 'Accommodation details will be updated soon. Stay tuned!',
  },
  {
    question: 'Can I register after the deadline?',
    answer: 'Late registrations may be allowed at an extra fee, subject to availability.',
  },
];

export const CONTACT = {
  email: 'contact@gravity2k26.com',
  phone: '+91 XXXX-XXX-XXX',
  address: 'Your College Name, City, State - PIN',
};
