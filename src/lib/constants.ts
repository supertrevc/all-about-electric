import {
  Zap,
  Home,
  Wrench,
  Hammer,
  Building2,
  Plug,
  ShieldCheck,
  Clock,
  BadgeDollarSign,
  Award,
  type LucideIcon,
} from 'lucide-react';

// Prospect demo: the Vercel concept URL, NOT allaboutelectricaz.com. A demo must not
// advertise the client's own domain as canonical/sitemap host — that is a
// production signal the concept has not earned. Point it at the real domain
// at launch, alongside SITE_SEARCH_VISIBILITY=public.
export const SITE_URL = 'https://all-about-electric-nu.vercel.app';

export const BUSINESS = {
  name: 'All About Electric Service & Maintenance LLC',
  shortName: 'All About Electric',
  tagline: 'Trusted Master Electricians Serving Oro Valley & Tucson for 17+ Years',
  owner: 'Michael Powelson',
  ownerTitle: 'Master Electrician',
  phone: '(520) 591-5446',
  phoneRaw: '+15205915446',
  phoneHref: 'tel:+15205915446',
  email: 'allaboutelectricservice@gmail.com',
  emailHref: 'mailto:allaboutelectricservice@gmail.com',
  address: {
    locality: 'Tucson',
    region: 'AZ',
    postalCode: '85704',
    country: 'US',
    full: 'Tucson, Arizona 85704',
  },
  hours: {
    display: [
      { day: 'Monday – Friday', hours: '9:00 AM – 5:00 PM' },
      { day: 'Saturday', hours: 'By appointment' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    schemaSpec: 'Mo-Fr 09:00-17:00',
  },
  license: 'Licensed Arizona Specialty Dual Contractor',
  credentials: {
    years: '17+',
    buildZoom: '98',
    rankingTop: '16%',
    totalAZContractors: '71,576',
  },
  social: [] as string[],
} as const;

export const SERVICE_AREAS = [
  {
    city: 'Oro Valley',
    zips: ['85704', '85737', '85739', '85755'],
  },
  {
    city: 'Tucson',
    zips: ['85710', '85719'],
  },
  {
    city: 'SaddleBrooke',
    zips: [],
  },
] as const;

export const SERVICE_AREA_CITIES = SERVICE_AREAS.map((a) => a.city);

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: 'panel-upgrades',
    title: 'Electrical Panel Upgrades',
    short: 'Modern 200-amp service and breaker replacements to safely power today\'s homes.',
    long:
      'Older panels and overloaded breakers are fire risks. We upgrade to 200-amp service, replace failing breakers, and bring your panel up to current Arizona electrical code so you can add EV chargers, HVAC, or addition circuits with confidence.',
    icon: Zap,
  },
  {
    slug: 'smart-home-automation',
    title: 'Smart Home Automation',
    short: 'Smart switches, lighting, and integrated systems wired the right way.',
    long:
      'From smart switches and dimmers to whole-home lighting scenes and integrated automation, we install the wiring backbone behind the systems you actually use. Compatible with the major platforms — done cleanly and safely.',
    icon: Home,
  },
  {
    slug: 'troubleshooting-repairs',
    title: 'Electrical Troubleshooting',
    short: 'Tripped breakers, dead outlets, mystery wiring — we find the root cause.',
    long:
      'Flickering lights, breakers that won\'t stay set, half-dead circuits, GFCI trips you can\'t reset — we diagnose the actual fault, not the symptom, and fix it the right way the first time.',
    icon: Wrench,
  },
  {
    slug: 'new-installations',
    title: 'New Construction & Installations',
    short: 'New circuits, outlets, lighting, EV chargers, and full project wiring.',
    long:
      'Adding a room, finishing a garage, wiring a workshop, or building from the ground up — we plan, pull, and terminate the right gauge wire and breakers for the load, inspected and code-compliant.',
    icon: Hammer,
  },
  {
    slug: 'commercial-electrical',
    title: 'Commercial Electrical Services',
    short: 'Service calls, build-outs, and maintenance for Tucson-area businesses.',
    long:
      'Tenant improvements, lighting retrofits, dedicated circuits for equipment, and emergency service calls. We keep your operation powered up with minimal downtime, scheduled around your business hours.',
    icon: Building2,
  },
  {
    slug: 'residential-wiring',
    title: 'Residential Wiring & Outlets',
    short: 'Outlets, dedicated circuits, ceiling fans, and whole-home rewires.',
    long:
      'Adding outlets where you actually need them, dedicated circuits for appliances, ceiling fans and fixtures, and full or partial rewires for older homes. Clean work behind the wall, neat work in front of it.',
    icon: Plug,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Master Electrician on Every Job',
    body: 'Michael personally handles or supervises every project — no rotating subs, no apprentices left alone with your wiring.',
    icon: Award,
  },
  {
    title: 'Same-Day Response',
    body: 'We answer the phone. Most service calls in the Oro Valley / Tucson area get a response the same day.',
    icon: Clock,
  },
  {
    title: 'Transparent Pricing',
    body: 'The price we quote on the phone is the price you pay. No surprise add-ons after the work is done.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Workmanship Guaranteed',
    body: 'Licensed, insured, and standing behind every job. If it isn\'t right, we make it right.',
    icon: ShieldCheck,
  },
];

export const STATS = [
  { label: 'Years Experience', value: '17+' },
  { label: 'Top 16% of AZ Contractors', value: 'Top 16%' },
  { label: 'BuildZoom Score', value: '98' },
  { label: 'Local Projects', value: 'Hundreds' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Michael answered when I called and I told him of the scope of the work I wanted done and he called the next day to come out. Michael was very professional, very quick in getting the job done and kept making sure I was happy with what he was doing. The cost was exactly in line with what he told me on the phone. Would recommend them to anyone needing service in Oro Valley or SaddleBrooke.',
    author: 'Verified Customer',
    location: 'Oro Valley, AZ',
  },
  {
    quote:
      'We had a half-dozen outlets that never worked right since we bought the house. Michael traced the whole circuit, found a bad junction in the attic, and fixed it in one visit. Honest guy, fair price, knew exactly what he was doing.',
    author: 'David M.',
    location: 'SaddleBrooke, AZ',
  },
  {
    quote:
      'Upgraded our panel to 200-amp and added a circuit for the EV charger. Showed up on time, cleaned up after himself, charged exactly what he quoted. Hard to find contractors like this anymore.',
    author: 'Susan R.',
    location: 'Oro Valley, AZ',
  },
];

export const FAQS = [
  {
    q: 'What areas do you serve?',
    a: 'We serve Oro Valley (zip codes 85704, 85737, 85739, 85755), Tucson (85710, 85719), and SaddleBrooke, Arizona. If you\'re in the greater Northwest Tucson area, give us a call — we likely cover you.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. We\'re a Licensed Arizona Specialty Dual Contractor, fully insured, and Michael Powelson is a Master Electrician with 17+ years of experience. Our BuildZoom score is 98, placing us in the top 16% of 71,576 licensed Arizona contractors.',
  },
  {
    q: 'Do you offer free estimates?',
    a: 'For most residential and small commercial projects, yes — we provide a free quote based on the scope of work after a quick conversation or site visit. Call (520) 591-5446 or send us a request through our contact form.',
  },
  {
    q: 'How quickly can you respond to service calls?',
    a: 'We answer the phone during business hours and typically respond to service requests the same day. For non-emergency quotes, we get back to you within 24 hours — usually much faster.',
  },
  {
    q: 'Do you handle both residential and commercial work?',
    a: 'Yes. We work on single-family homes, additions, remodels, and small to mid-size commercial spaces — tenant improvements, lighting retrofits, dedicated equipment circuits, and ongoing maintenance.',
  },
  {
    q: 'Can you help with smart home installations and panel upgrades?',
    a: 'Absolutely. Smart switches, lighting scenes, integrated home automation wiring, and 200-amp panel upgrades are some of the most common jobs we do. We handle the wiring side cleanly so your devices work the way they\'re supposed to.',
  },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
