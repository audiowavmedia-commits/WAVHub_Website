/**
 * Single source of truth for WAVHub's public business facts.
 *
 * Every page's structured data and /llms.txt read from here, so search
 * engines and AI answer engines see one consistent entity. Change a fact
 * here and it changes everywhere.
 *
 * Facts are taken from what the site itself shows (home, WAVDesk page,
 * footer) as of 2026-12-06. Social profiles are the ones linked in the footer.
 */
export const SITE_URL = 'https://wavhub.global';

export const business = {
  name: 'WAVHub',
  legalName: 'WAVHub Inc.',
  alternateNames: ['WAVHub Inc.', 'WAV Hub'],
  tagline: 'Programmatic audio advertising in the Philippines',
  description:
    'WAVHub Inc. is a Philippine audio company. Its WAVDesk platform lets advertisers and media agencies buy exclusive transit audio (PITX landport terminal and MRT-3 trains), in-store audio at Mercury Drug, and Philippine mobile, web and social placements as one programmatic plan. WAVHub also runs WAVFlow6 NXT, a music-for-business service, WAVMerlaud, an IP public address and voice alarm line built with Merlaud, and WAVHub Records.',
  email: 'inquire@wav.global',
  address: {
    street: '118 Brgy. Ulat',
    locality: 'Silang',
    region: 'Cavite',
    postalCode: '4118',
    country: 'PH',
    display: '118 Brgy. Ulat, Silang, Cavite 4118, Philippines',
  },
  serviceArea: 'Philippines',
  /** Confirmed by the owner, 2026-12-06. */
  founded: '2015',
  softwareSince: '2010',
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], open: '09:00', close: '18:00', display: 'Monday to Friday, 9:00 AM to 6:00 PM' },
  sameAs: [
    'https://www.facebook.com/150185871789719',
    'https://www.instagram.com/wavhub.global/',
    'https://www.linkedin.com/company/13203858/',
    'https://www.x.com/WAVCarlos',
  ],
  logo: `${SITE_URL}/assets/wavhub-logo-2026.png`,
  image: `${SITE_URL}/og-image.png`,
} as const;

/** WAVHub's product lines, described once and reused in schema and llms.txt. */
export const products = [
  {
    name: 'WAVDesk',
    url: `${SITE_URL}/advertisers`,
    description:
      'Programmatic advertising platform that links exclusive transit audio (PITX landport terminal, MRT-3 trains), Philippine mobile, web and social placements, and in-store audio at Mercury Drug into one plan, one report and one invoice. Tagline: Commute. Scroll. Buy.',
  },
  {
    name: 'WAVFlow6 NXT',
    url: 'https://wavflow.co/',
    description: 'Music-for-business service: licensed in-store music, scheduling and zoning for retail, restaurants and hospitality.',
  },
  {
    name: 'WAVMerlaud',
    url: 'https://wavmerlaud.com/',
    description:
      'IP public address and voice alarm systems for commercial and industrial buildings. WAVHub Inc. is the exclusive partner and authorized distributor and integrator of Merlaud in the Philippines.',
  },
  {
    name: 'WAVHub Records',
    url: `${SITE_URL}/wavhub-records`,
    description: 'Music publishing and artist development.',
  },
] as const;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** The one business entity, emitted identically on every page. */
export function organizationNode(): Record<string, unknown> {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: business.name,
    legalName: business.legalName,
    alternateName: business.alternateNames,
    description: business.description,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: business.logo },
    image: business.image,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    foundingDate: business.founded,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: business.hours.days, opens: business.hours.open, closes: business.hours.close },
    ],
    areaServed: { '@type': 'Country', name: 'Philippines' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: business.email,
      url: `${SITE_URL}/contact-us`,
      availableLanguage: ['English', 'Filipino'],
    },
    sameAs: business.sameAs,
    knowsAbout: [
      'Programmatic audio advertising',
      'Transit audio advertising',
      'In-store audio advertising',
      'Retail media networks',
      'Music for business',
      'IP public address systems',
    ],
    makesOffer: products.map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: p.name, description: p.description, url: p.url },
    })),
  };
}

export function websiteNode(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    url: `${SITE_URL}/`,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}
