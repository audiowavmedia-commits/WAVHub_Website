import { Helmet } from '@dr.pogodin/react-helmet';
import { Link, useLoaderData } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { home } from 'virtual:content';
import { formatPostDate } from '@/lib/blog';
import type { BlogPost } from '@/lib/blog';

const site = 'https://wavhub.global';


// ─── Section fade-in wrapper ──────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { latestPosts } = useLoaderData() as { latestPosts: BlogPost[] };

  return (
    <>
      <Helmet>
        <title>WAVHub — Programmatic Audio Network | Media Agency & Trading Desk Inventory</title>
        <meta
          name="description"
          content="WAVHub is a programmatic audio network built for media agencies and trading desks — verified locations across pharmacy, transit, and retail. Precision scheduling, compliance-cleared, verified delivery. Request a media kit."
        />
        <link rel="canonical" href={`${site}/`} />
        <meta property="og:title" content="WAVHub — Programmatic Audio Network | Media Agency & Trading Desk Inventory" />
        <meta
          property="og:description"
          content="A programmatic audio network built for media agencies and trading desks. Verified locations across pharmacy, transit, and retail. Precision scheduling. Verified delivery."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/`} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAVHub — Programmatic Audio Network | Media Agency & Trading Desk Inventory" />
        <meta
          name="twitter:description"
          content="A programmatic audio network for media agencies and trading desks — verified locations across pharmacy, transit, and retail. Precision scheduling. Verified delivery."
        />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="programmatic audio advertising Philippines, media agency audio network, trading desk audio inventory, in-location audio advertising, audio OOH Philippines, WAVHub media kit, WAVDesk programmatic audio, pharmacy audio advertising Philippines, transit audio advertising Philippines, PITX audio advertising, MRT-3 audio advertising, Mercury Drug audio ads, AdTech Philippines, audio advertising network Philippines" />
        <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': `${site}/#website`,
                name: 'WAVHub',
                url: `${site}/`,
                potentialAction: {
                  '@type': 'SearchAction',
                  target: { '@type': 'EntryPoint', urlTemplate: `${site}/?q={search_term_string}` },
                  'query-input': 'required name=search_term_string',
                },
              },
              {
                '@type': ['Organization', 'LocalBusiness', 'AdvertisingAgency'],
                '@id': `${site}/#organization`,
                name: 'WAVHub',
                alternateName: ['WAVHub Global', 'WAV Hub Philippines'],
                url: `${site}/`,
                logo: `${site}/assets/June 2025 WAV.jpg`,
                email: 'info@wav.global',
                description: 'WAVHub™ is the Philippines\' only programmatic audio advertising network built for media agencies and trading desks — delivering data-driven, location-specific audio campaigns across 500+ verified retail pharmacies, transit hubs, and in-store networks. Powered by WAVNetwork AOS™, WAVCom compliance, and WAVTPAS integration.',
                foundingDate: '2024',
                knowsAbout: [
                  'Programmatic audio advertising',
                  'Out-of-home audio advertising',
                  'In-location audio advertising',
                  'Digital audio advertising Philippines',
                  'Retail audio networks',
                  'Transit audio advertising',
                  'Audio ad operations systems',
                  'Media agency audio inventory',
                  'Trading desk audio buying',
                  'IoT audio hardware',
                  'Audio compliance technology',
                  'DOOH audio Philippines',
                ],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'WAVHub Programmatic Audio Products',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'WAVNetwork AOS™',
                        description: 'Full-stack programmatic audio ad operations system for in-location broadcast across pharmacies, transit hubs, and retail networks.',
                        url: `${site}/wavnetwork-aos`,
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'WAVCom',
                        description: 'Audio compliance and content governance engine ensuring every ad meets regulatory, brand-safety, and network standards before broadcast.',
                        url: `${site}/wavcom`,
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'WAVTPAS',
                        description: 'Third-party audio services integration gateway connecting DSPs, creative studios, and content libraries to the WAVHub ecosystem.',
                        url: `${site}/wavtpas`,
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'WAVFlow6 NXT',
                        description: 'Next-generation audio campaign workflow and delivery management platform.',
                        url: 'https://wavflow.co/',
                      },
                    },
                  ],
                },
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: '118 Brgy. Ulat, Silang, Cavite 4118, Philippines',
                  addressLocality: 'Silang',
                  addressRegion: 'Cavite',
                  postalCode: '4118',
                  addressCountry: 'PH',
                },
                areaServed: [
                  { '@type': 'Country', name: 'Philippines' },
                  { '@type': 'Place', name: 'Southeast Asia' },
                ],
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: 'Monday',
                    opens: '10:00',
                    closes: '24:00',
                  },
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '10:00',
                    closes: '17:00',
                  },
                ],
                sameAs: [
                  // Social profiles
                  'https://www.facebook.com/150185871789719',
                  'https://www.instagram.com/wavhub.global/',
                  'https://www.linkedin.com/company/13203858/',
                  'https://www.x.com/WAVCarlos',
                  // Canonical site
                  'https://wavhub.global',
                  // Press & about pages (entity consolidation)
                  'https://wavhub.global/press',
                  'https://wavhub.global/about',
                  'https://wavhub.global/partners',
                  // Business directories (AI knowledge graph anchors)
                  'https://www.crunchbase.com/organization/wavhub',
                  'https://www.g2.com/products/wavhub',
                  // Ecosystem properties
                  'https://wavflow.co',
                  'https://wavmerlaud.com',
                ],
              },
              {
                '@type': 'WebPage',
                '@id': `${site}/#webpage`,
                url: `${site}/`,
                name: 'WAVHub — Programmatic Audio Network | Media Agency & Trading Desk Inventory',
                description: 'WAVHub is the Philippines\' programmatic audio network for media agencies and trading desks — 500+ verified locations across pharmacy, transit, and retail. Precision scheduling, compliance-cleared, verified delivery.',
                isPartOf: { '@id': `${site}/#website` },
                about: { '@id': `${site}/#organization` },
                speakable: {
                  '@type': 'SpeakableSpecification',
                  cssSelector: ['h1', '.hero-headline', '.stat-strip'],
                },
                datePublished: '2025-01-01',
                dateModified: '2026-10-21',
              },
              {
                '@type': 'FAQPage',
                '@id': `${site}/#faq`,
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is WAVHub?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVHub is the Philippines\' only programmatic audio advertising network built specifically for media agencies and trading desks. It delivers data-driven, location-specific audio campaigns across 500+ verified retail pharmacies, transit hubs, and in-store networks using its proprietary WAVNetwork AOS™ technology.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is programmatic audio advertising?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Programmatic audio advertising is the automated, data-driven buying and delivery of audio ads across digital audio channels and physical in-location networks. WAVHub specialises in in-location programmatic audio — delivering targeted audio ads inside pharmacies, transit hubs, and retail environments at the exact moment purchase decisions are made.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is WAVNetwork AOS™?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVNetwork AOS™ (Audio Operations System) is WAVHub\'s full-stack programmatic audio infrastructure — the operating system for in-location audio advertising. It handles precision scheduling, compliance screening via WAVCom, third-party integrations via WAVTPAS, and verified delivery reporting across all network locations.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Where does WAVHub operate?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVHub operates primarily in the Philippines with 500+ verified locations across retail pharmacies, transit hubs, and in-store networks. The platform is built for Southeast Asian expansion, serving media agencies and trading desks across the region.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How do media agencies buy WAVHub inventory?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Media agencies and trading desks can access WAVHub\'s programmatic audio inventory by submitting a brief via the contact form at wavhub.global/contact-us. WAVHub commits to a 48-hour brief response and provides agency-ready media kits, rate cards, and campaign planning support.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is WAVCom?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVCom is WAVHub\'s proprietary audio compliance and content governance engine. It screens every audio ad for regulatory compliance, brand safety, and network standards before broadcast — ensuring advertisers and network operators meet all legal and quality requirements.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What types of locations does WAVHub cover?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVHub\'s network covers retail pharmacies (including major drugstore chains), transit hubs (bus terminals, transport exchanges), and in-store retail environments. All locations are verified and compliance-cleared for audio advertising broadcast.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How many targeting options does WAVHub offer?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'WAVHub offers 762 targeting options across six dimensions: Location & Environment (180+), Audience & Demographics (140+), Time & Daypart (120+), Category & Brand Safety (160+), Campaign & Delivery (100+), and Integration & Data (62+). This gives media agencies and trading desks the same targeting depth for in-location audio as any major digital programmatic platform.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Can WAVHub campaigns be targeted by time of day?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. WAVHub supports precision daypart scheduling — morning commute, lunch window, after-work peak, weekend shopper, payday window, and holiday periods — matched to dwell-time data at each location. Campaigns can be scheduled by location, time-of-day, and day-of-week.',
                    },
                  },
                ],
              },
              {
                '@type': 'NewsArticle',
                '@id': `${site}/press#wavmerlaud-partnership-2026`,
                headline: 'WAVHub and Merlaud partner on every WAVMerlaud installation',
                datePublished: '2026-10-21',
                dateModified: '2026-10-21',
                description: 'Every WAVMerlaud system in the Philippines is now designed, verified, vetted and installed by certified Merlaud personnel — bringing the same engineering standard as Singapore\'s MRT and LRT networks to Philippine clients.',
                url: `${site}/press`,
                author: { '@type': 'Person', name: 'Carlos Hinolan', jobTitle: 'CEO & CTO, WAVHub' },
                publisher: { '@id': `${site}/#organization` },
                about: { '@id': `${site}/#organization` },
                locationCreated: {
                  '@type': 'Place',
                  name: 'Silang, Cavite, Philippines',
                },
              },
            ],
          }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>

        {/* ══════════════════════════════════════════════════════════════
            SECTION 1 — HERO (full-bleed, TTD-style)
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
          {/* Full-bleed hero image — slow Ken Burns forward zoom */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/airo-assets/images/uploads/hero-u85e50lwik-1785146988495-file-3nmzjybl7m"
              alt="Programmatic audio advertising — commuters and shoppers inside a transit hub"
              className="w-full h-full object-cover"
              style={{
                animation: 'heroZoom 22s ease-out forwards',
                transformOrigin: 'center center',
                objectPosition: '70% center',
                willChange: 'transform',
              }}
              loading="eager"
              fetchPriority="high"
              width={1920}
              height={1080}
            />
          </div>
          {/* Hero keyframes moved to globals.css for static extraction */}
          {/* Left-side scrim — dark wash over text half, fades to transparent right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, color-mix(in srgb, var(--surface-pit) 90%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 78%, transparent) 30%, color-mix(in srgb, var(--surface-pit) 45%, transparent) 55%, color-mix(in srgb, var(--surface-pit) 10%, transparent) 80%, transparent 100%)',
            }}
          />
          {/* Bottom fade — deep bleed into next section, no hard line */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, var(--surface-base) 0%, color-mix(in srgb, var(--surface-base) 80%, transparent) 12%, color-mix(in srgb, var(--surface-base) 50%, transparent) 22%, color-mix(in srgb, var(--surface-base) 15%, transparent) 38%, transparent 58%)',
            }}
          />

          {/* Hero text — anchored to bottom-left like TTD */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-28 pt-28 sm:pt-32 lg:pt-40 w-full">
            <div className="max-w-3xl flex flex-col gap-4 sm:gap-6">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
                className="text-xs font-semibold uppercase tracking-widest"
                style={{
                  color: 'hsl(var(--primary))',
                  textShadow: 'var(--hero-shadow-eyebrow)',
                }}
              >
                {home.hero.eyebrow}
              </motion.span>
              {/* H1: "WAVDesk - " prefix static, then "Commute. Scroll. Buy." word-by-word */}
              <h1
                className="text-4xl xl:text-5xl font-black leading-[1.1] text-white"
                style={{
                  fontFamily: 'var(--font-heading)',
                  maxWidth: '720px',
                  textShadow: 'var(--hero-shadow-h1)',
                }}
              >
                {/* Static prefix */}
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' as const }}
                  className="inline"
                >
                  WAVDesk —{' '}
                </motion.span>
                {/* Staggered words */}
                {['Commute.', 'Scroll.', 'Buy.'].map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.55 + i * 0.4, ease: 'easeOut' as const }}
                    className="inline-block mr-[0.22em]"
                    style={{
                      color: i === 2 ? 'hsl(var(--primary))' : 'white',
                      textShadow: i === 2 ? '0 0 24px rgba(245,197,24,0.45)' : 'var(--hero-shadow-h1)',
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              {/* Subhead fades in after all three words land */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.85, ease: 'easeOut' as const }}
                className="text-base lg:text-lg leading-relaxed max-w-xl"
                style={{
                  color: 'var(--hero-text-body)',
                  textShadow: 'var(--hero-shadow-body)',
                }}
              >
                {home.hero.subhead}
              </motion.p>

              {/* CTA — appears last, then pulses once, then holds steady glow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.3, ease: 'easeOut' as const }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
                  style={{
                    background: 'hsl(var(--primary))',
                    color: 'hsl(var(--background))',
                    animation: 'ctaGlowPulse 2.6s ease-out 2.8s 1 forwards, ctaGlowSteady 3s ease-in-out 5.5s infinite alternate',
                    boxShadow: 'var(--hero-shadow-cta)',
                  }}
                >
                  {home.hero.cta_primary}
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            SECTION 1B — DAYPARTS + INVENTORY (merged)
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28 relative overflow-hidden"
          style={{
            background: 'var(--surface-base)',
          }}
        >
          {/* Ambient section glow */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-gold)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            {/* — Dayparts header — */}
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {home.dayparts.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {home.dayparts.heading}
              </h2>
            </FadeIn>

            {/* — Three daypart cards with timeline connector — */}
            <div className="relative">
              <div
                className="hidden lg:block absolute top-[52px] left-[calc(16.666%+24px)] right-[calc(16.666%+24px)] h-px"
                style={{
                  background: `linear-gradient(90deg, hsl(var(--gold-glow-btn)) 0%, hsl(var(--gold-glow-hero)) 50%, hsl(var(--gold-glow-btn)) 100%)`,
                }}
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                {home.dayparts.items.map((item, idx) => (
                  <FadeIn key={item.id} delay={idx * 0.12}>
                    <div
                      className="flex flex-col gap-5 p-8 h-full transition-all duration-300 glass-card"
                      style={{
                        borderRadius: '16px',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.background = 'var(--glass-bg-hover)';
                        el.style.borderColor = 'var(--glass-border-gold)';
                        el.style.boxShadow = 'var(--glass-shadow-gold), var(--glass-inset-gold)';
                        el.style.transform = 'translateY(-6px)';
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.background = '';
                        el.style.borderColor = '';
                        el.style.boxShadow = '';
                        el.style.transform = 'translateY(0)';
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                          style={{
                            background: 'var(--icon-badge-gold-bg)',
                            border: '1px solid var(--icon-badge-gold-border)',
                            boxShadow: 'var(--icon-badge-gold-shadow)',
                          }}
                        >
                          <span
                            className="text-xs font-black tabular-nums"
                            style={{ color: 'hsl(var(--primary))', fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
                          >
                            {item.time}
                          </span>
                        </div>
                        <div>
                          <p className="text-base font-black text-white leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
                            {item.label}
                          </p>
                          <p className="text-xs mt-1" style={{ color: 'hsl(var(--white-muted))' }}>
                            {item.context}
                          </p>
                        </div>
                      </div>
                      <div style={{ height: '1px', background: 'hsl(var(--white-divider))' }} />
                      <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--white-body))' }}>
                        {item.body}
                      </p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* — Inventory divider — */}
            <FadeIn>
              <div
                className="mt-16 mb-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
                style={{ borderTop: '1px solid hsl(var(--divider-subtle))', paddingTop: '3rem' }}
              >
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'hsl(var(--primary))' }}
                  >
                    {home.dayparts.inventory_eyebrow}
                  </span>
                  <h3
                    className="text-base sm:text-lg lg:text-xl font-black text-white mt-2 leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {home.dayparts.inventory_heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed max-w-xl" style={{ color: 'hsl(var(--white-body))' }}>
                    {home.dayparts.inventory_body}
                  </p>
                </div>
                <Link
                  to="/advertisers"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold shrink-0 transition-opacity hover:opacity-80"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', boxShadow: 'var(--shadow-gold-sm)' }}
                >
                  Get to know our platform
                  <ChevronRight size={14} />
                </Link>
              </div>
            </FadeIn>

            {/* — Channel chips — */}
            <FadeIn delay={0.1}>
              <div className="flex flex-wrap gap-3">
                {home.channels.items.map((item) => (
                  <span
                    key={item.id}
                    className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-default"
                    style={{
                      background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)',
                      color: 'hsl(var(--white-body))',
                      boxShadow: 'var(--glass-shadow)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--glass-bg-hover)';
                      e.currentTarget.style.borderColor = 'var(--glass-border-gold)';
                      e.currentTarget.style.color = 'hsl(var(--primary))';
                      e.currentTarget.style.boxShadow = 'var(--glass-shadow-gold)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--glass-bg)';
                      e.currentTarget.style.borderColor = 'var(--glass-border)';
                      e.currentTarget.style.color = 'hsl(var(--white-body))';
                      e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
                    }}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </FadeIn>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            SECTION 3 — PLATFORM: heading + three always-visible cards
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="relative overflow-hidden"
          style={{
            background: 'var(--surface-raise)',
            borderTop: '1px solid var(--glass-border)',
          }}
        >
          {/* Ambient section glow */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-blue)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 relative">

            {/* Top row: eyebrow + heading + CTA */}
            <FadeIn className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div className="flex flex-col gap-4 max-w-2xl">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'hsl(var(--primary))' }}
                >
                  {home.platform.eyebrow}
                </span>
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {home.platform.heading}
                </h2>
              </div>
              <div className="shrink-0">
                <Link
                  to="/advertisers"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-75"
                  style={{ color: 'hsl(var(--primary))' }}
                >
                  {home.platform.cta}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </FadeIn>

            {/* Three cards — glass panels */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {home.platform.tabs.map((t, idx) => (
                <FadeIn key={t.id} delay={idx * 0.08}>
                  <div
                    className="flex flex-col gap-5 px-8 py-10 h-full glass-card transition-all duration-300"
                    style={{ borderRadius: '16px' }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = 'var(--glass-border-gold)';
                      el.style.boxShadow = 'var(--glass-shadow-gold), var(--glass-inset-gold)';
                      el.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = '';
                      el.style.boxShadow = '';
                      el.style.transform = 'translateY(0)';
                    }}
                  >
                    {/* Gold numbered label with glow */}
                    <div className="flex items-center gap-3">
                      <span
                        className="text-2xl font-black tabular-nums leading-none"
                        style={{
                          color: 'hsl(var(--primary))',
                          fontFamily: 'var(--font-heading)',
                          textShadow: '0 0 20px hsl(var(--gold-glow-btn))',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div style={{ height: '1px', background: 'var(--glass-border)' }} />
                    <h3
                      className="text-sm font-black text-white leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {t.heading}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'hsl(var(--white-body))' }}
                    >
                      {t.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </section>
        {/* AGENCY SERVICES SECTION MOVED TO /advertisers */}

        {/* ══════════════════════════════════════════════════════════════
            SECTION 5 — NEWS / INSIGHTS (live blog posts)
        ══════════════════════════════════════════════════════════════ */}
        {(() => {
          const latestPosts2 = latestPosts;
          return (
            <section
              className="py-20 lg:py-32 relative overflow-hidden"
              style={{
                background: 'var(--surface-base)',
                borderTop: '1px solid var(--glass-border)',
              }}
            >
              {/* Ambient glow */}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-gold)' }} />
              <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
                <FadeIn className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
                  <div>
                    <span
                      className="text-xs font-semibold uppercase tracking-widest"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {home.news.eyebrow}
                    </span>
                    <h2
                      className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 leading-tight"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {home.news.heading}
                    </h2>
                    <p className="text-sm mt-3 max-w-lg" style={{ color: 'hsl(var(--white-body))' }}>
                      {home.news.body}
                    </p>
                  </div>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 transition-opacity hover:opacity-75"
                    style={{ color: 'hsl(var(--primary))' }}
                  >
                    {home.news.cta}
                    <ArrowRight size={15} />
                  </Link>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {latestPosts2.map((post, idx) => (
                    <FadeIn key={post.id} delay={idx * 0.08}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="group flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 h-full glass-card"
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = 'var(--glass-border-gold)';
                          el.style.boxShadow = 'var(--glass-shadow-gold), var(--glass-inset-gold)';
                          el.style.transform = 'translateY(-5px)';
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = '';
                          el.style.boxShadow = '';
                          el.style.transform = 'translateY(0)';
                        }}
                      >
                        <div className="flex items-center gap-3 flex-wrap">
                          {post.category && (
                            <span
                              className="text-xs font-semibold px-2.5 py-1 rounded-full"
                              style={{ background: 'hsl(var(--gold-bg-subtle))', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--gold-border-dim))' }}
                            >
                              {post.category}
                            </span>
                          )}
                          <span className="text-xs" style={{ color: 'hsl(var(--text-faint))' }}>
                            {formatPostDate(post.publishedAt, 'short')}
                          </span>
                        </div>
                        <h3
                          className="text-base font-bold text-white leading-snug group-hover:text-primary transition-colors duration-200 flex-1"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'hsl(var(--text-dim))' }}>
                            {post.excerpt}
                          </p>
                        )}
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
                          style={{ color: 'hsl(var(--text-soft))' }}
                        >
                          Read more <ArrowRight size={12} />
                        </span>
                      </Link>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* ══════════════════════════════════════════════════════════════
            SECTION 6 — CTA BAND (full-bleed image + form prompt)
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden" style={{ minHeight: '480px' }}>
          <img
            src="/airo-assets/images/pages/home/cta-band"
            alt="Commuters rushing through a transit station"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            loading="lazy"
            width={1920}
            height={700}
          />
          {/* Deep scrim */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, hsl(var(--background) / 0.92) 0%, hsl(var(--background) / 0.72) 50%, hsl(var(--background) / 0.28) 100%)',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-32">
            <FadeIn className="max-w-xl flex flex-col gap-6">
              {/* Glass panel behind CTA text */}
              <div
                className="glass-card p-8 sm:p-10 flex flex-col gap-6"
                style={{ borderRadius: '20px' }}
              >
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {home.cta_band.heading}
                </h2>
                <p className="text-base" style={{ color: 'hsl(var(--text-hero))' }}>
                  {home.cta_band.body}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                    style={{
                      background: 'hsl(var(--primary))',
                      color: 'hsl(var(--primary-foreground))',
                      boxShadow: 'var(--shadow-gold-lg)',
                    }}
                  >
                    {home.cta_band.cta}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>
  );
}
