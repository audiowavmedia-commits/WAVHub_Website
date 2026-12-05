/**
 * Search, answer-engine and social metadata for every static public page.
 *
 * FAQ entries here are rendered BOTH as visible answers on the page
 * (FaqSection) and as FAQPage structured data (SeoHead), so markup can never
 * drift from what visitors read. Blog posts take their metadata from the
 * post itself.
 *
 * When a page's content changes, bump MODIFIED (drives sitemap lastmod and
 * the dateModified in structured data).
 */
import { SITE_URL } from './site-facts';

export interface Faq {
  q: string;
  a: string;
}

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Short name used in breadcrumbs and /llms.txt. */
  name: string;
  /** One-line purpose shown in /llms.txt. */
  purpose: string;
  pageType?: string;
  ogType?: 'website' | 'article';
  indexable: boolean;
  dateModified: string;
  priority?: number;
  faqs?: Faq[];
}

const MODIFIED = '2026-12-06';

export const pages: PageSeo[] = [
  {
    path: '/',
    name: 'Home',
    title: 'WAVHub | Programmatic Audio Advertising in the Philippines',
    description:
      'WAVDesk by WAVHub puts your brand on PITX and MRT-3 audio, Philippine mobile and social, and Mercury Drug in-store audio in one programmatic plan.',
    purpose: 'What WAVHub and WAVDesk are, where ads play, and how to start a campaign.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 1.0,
    faqs: [
      {
        q: 'What is WAVHub?',
        a: 'WAVHub Inc. is a Philippine audio company based in Silang, Cavite. It runs WAVDesk, a programmatic advertising platform for transit, mobile and in-store audio; WAVFlow6 NXT, a music-for-business service; WAVMerlaud, an IP public address line built with Merlaud; and WAVHub Records.',
      },
      {
        q: 'What is WAVDesk?',
        a: 'WAVDesk is WAVHub’s programmatic advertising platform. It links exclusive transit audio, Philippine mobile, web and social placements, and in-store retail audio into one plan, so the same audience hears and sees a brand on the commute, on their phone, and at the store counter. One brief, one report, one invoice.',
      },
      {
        q: 'Where do WAVDesk ads play?',
        a: 'At the landport terminal (audio, LED walls and a sampling booth), inside the trains on Metro Manila’s EDSA line, in the aisles and at the counter of the country’s largest drugstore chain, and on Philippine news sites, apps and social platforms. Mercury Drug, MRT-3 and PITX audio are exclusive to WAVDesk.',
      },
      {
        q: 'Can I buy just one environment?',
        a: 'Yes. Every placement can run alone or as part of a single WAVDesk plan. Many brands start with the landport, drugstores or trains, then add the other touchpoints once they see the report.',
      },
      {
        q: 'How do I know my ad actually played?',
        a: 'Every play is logged with the location, date and time. You receive the log with your report, not just a summary.',
      },
      {
        q: 'How fast can a campaign go live?',
        a: 'You get a plan within 48 hours of your brief. Once you approve it and send final audio, most campaigns go live within a week.',
      },
      {
        q: 'How much does WAVDesk advertising cost?',
        a: 'Pricing depends on the environment, daypart and flight length. Request the media kit for the current rate card, or send a brief with your budget and WAVHub will plan to it.',
      },
    ],
  },
  {
    path: '/advertisers',
    name: 'WAVDesk',
    title: 'WAVDesk | Transit, Mobile and In-Store Audio Advertising',
    description:
      'Reach Filipinos on the train, on their phones and at the pharmacy counter. WAVDesk puts exclusive transit and in-store audio in one programmatic plan.',
    purpose: 'WAVDesk for advertisers and media agencies: environments, ad formats, targeting, workflow and FAQ.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.9,
  },
  {
    path: '/contact-us',
    name: 'Contact',
    pageType: 'ContactPage',
    title: 'Contact WAVHub | Send a Brief or Request a Media Kit',
    description:
      'Send WAVHub a campaign brief or request the WAVDesk media kit. You get a structured media plan within 48 hours. Email inquire@wav.global.',
    purpose: 'Send a campaign brief, request the media kit, or contact WAVHub (inquire@wav.global).',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: '/resources',
    name: 'Resources',
    pageType: 'CollectionPage',
    title: 'Resources and Case Studies | WAVHub',
    description:
      'Case studies, planning tools and guides for programmatic audio advertising in the Philippines, from the WAVHub team.',
    purpose: 'Case studies and planning resources for programmatic audio campaigns.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.7,
  },
  {
    path: '/wavhub-records',
    name: 'WAVHub Records',
    title: 'WAVHub Records | Music Publishing and Artist Development',
    description:
      'WAVHub Records is the music publishing and artist development arm of WAVHub. Learn what it does and how artists can submit music.',
    purpose: 'WAVHub Records: music publishing, artist development and how to submit music.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.6,
  },
  {
    path: '/wavmerlaud',
    name: 'WAVMerlaud',
    title: 'WAVMerlaud | IP Public Address and Voice Alarm by WAVHub',
    description:
      'WAVMerlaud is WAVHub’s IP public address and voice alarm line, built with Merlaud. WAVHub is Merlaud’s exclusive partner in the Philippines.',
    purpose: 'Short introduction to WAVMerlaud, with a link to its own site, wavmerlaud.com.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.6,
  },
  {
    path: '/about',
    name: 'About',
    pageType: 'AboutPage',
    title: 'About WAVHub | Company Profile, Address and Products',
    description:
      'Company profile of WAVHub Inc.: business details, address in Silang, Cavite, product lines and official profiles for directories and press.',
    purpose: 'Company profile: name, address, contact, product lines and official profiles.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: '/our-story',
    name: 'Our Story',
    pageType: 'AboutPage',
    title: 'Our Story | The Mission Behind WAVHub',
    description:
      'How WAVHub started, what it set out to fix in Philippine audio advertising, and the values and milestones behind the company.',
    purpose: 'Company history, mission, values and timeline.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.6,
  },
  {
    path: '/press',
    name: 'Press',
    title: 'Press and Media Kit | WAVHub',
    description:
      'WAVHub press releases and media contact, including the WAVHub and Merlaud installation partnership announced on 21 October 2026.',
    purpose: 'Press releases and media contact.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.7,
  },
  {
    path: '/partners',
    name: 'Partners',
    title: 'Partner with WAVHub | Venues, Agencies and Technology',
    description:
      'Partner with WAVHub as a venue or network owner, media agency or technology provider. See partner types, benefits and integration options.',
    purpose: 'Partnership types, benefits and integration options.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.7,
  },
  {
    path: '/blog',
    name: 'Blog',
    pageType: 'CollectionPage',
    title: 'WAV Insights | Audio Advertising Blog, Philippines',
    description:
      'Guides and analysis on programmatic audio, transit advertising, in-store audio and retail media in the Philippines, from the WAVHub team.',
    purpose: 'Index of WAVHub articles on programmatic audio, transit and in-store advertising.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    title: 'Privacy Policy | WAVHub',
    description: 'How WAVHub handles information you send through this website.',
    purpose: 'Privacy policy.',
    indexable: false,
    dateModified: MODIFIED,
  },
  {
    path: '/terms',
    name: 'Terms of Use',
    title: 'Terms of Use | WAVHub',
    description: 'Terms for using the WAVHub website.',
    purpose: 'Terms of use.',
    indexable: false,
    dateModified: MODIFIED,
  },
];

const byPath = new Map(pages.map((p) => [p.path, p]));

export function getPageSeo(path: string): PageSeo | undefined {
  return byPath.get(path);
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
