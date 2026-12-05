import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import {
  ArrowRight,
  Mail,
  MapPin,
  Clock,
  Globe,
  ExternalLink,
  Radio,
  Building2,
  Layers,
  Tag,
} from 'lucide-react';
import { about } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/about`;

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

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'About WAVHub — Programmatic Audio Network Philippines',
        description:
          "About WAVHub — the Philippines' only programmatic audio advertising network built for media agencies and trading desks.",
        isPartOf: { '@id': `${site}/#website` },
        about: { '@id': `${site}/#organization` },
        dateModified: '2026-10-15',
      },
      {
        '@type': ['Organization', 'LocalBusiness', 'AdvertisingAgency'],
        '@id': `${site}/#organization`,
        name: 'WAVHub',
        alternateName: ['WAVHub Global', 'WAV Hub Philippines', 'WAVHub™'],
        url: `${site}/`,
        logo: `${site}/assets/June 2025 WAV.jpg`,
        email: about.business.email,
        foundingDate: about.business.founded,
        description: about.hero.description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: about.business.addressStreet,
          addressLocality: about.business.addressCity,
          addressRegion: about.business.addressRegion,
          postalCode: about.business.addressPostal,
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
        knowsAbout: about.categories.map((c) => c.label),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Business Inquiries',
          email: about.business.email,
          url: `${site}/contact-us`,
          areaServed: 'PH',
          availableLanguage: 'English',
        },
        sameAs: [
          'https://www.facebook.com/150185871789719',
          'https://www.instagram.com/wavhub.global/',
          'https://www.linkedin.com/company/13203858/',
          'https://www.x.com/WAVCarlos',
          'https://www.crunchbase.com/organization/wavhub',
          'https://www.g2.com/products/wavhub',
          'https://wavflow.co',
          'https://wavmerlaud.com',
          `${site}/press`,
          `${site}/partners`,
        ],
      },
    ],
  };

  const socialProfiles = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/13203858/', note: 'Preferred for directory listings' },
    { label: 'Facebook', href: 'https://www.facebook.com/150185871789719', note: 'Preferred for directory listings' },
    { label: 'Instagram', href: 'https://www.instagram.com/wavhub.global/', note: 'Official profile' },
    { label: 'X (Twitter)', href: 'https://www.x.com/WAVCarlos', note: 'Official profile' },
  ];

  const ownedProfiles = [
    { label: 'Website', href: site, note: 'Primary — always link here' },
    { label: 'Press Kit', href: `${site}/press`, note: 'Boilerplate, assets, media contact' },
    { label: 'Partner Page', href: `${site}/partners`, note: 'Partnership information' },
    ...socialProfiles,
  ];

  return (
    <>
      <Helmet>
        <title>About WAVHub — Programmatic Audio Network Philippines | AdTech Directory Profile</title>
        <meta
          name="description"
          content="About WAVHub — the Philippines' only programmatic audio advertising network for media agencies and trading desks. NAP, categories, products, and directory profile."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="About WAVHub — Programmatic Audio Network Philippines" />
        <meta
          property="og:description"
          content="WAVHub is the Philippines' programmatic audio network for media agencies — 500+ verified locations across pharmacy, transit, and retail."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About WAVHub — Programmatic Audio Network Philippines" />
        <meta
          name="twitter:description"
          content="WAVHub is the Philippines' programmatic audio network for media agencies — 500+ verified locations."
        />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta
          name="keywords"
          content="WAVHub about, programmatic audio network Philippines, AdTech Philippines, in-location audio advertising, WAVHub directory listing, audio advertising agency Philippines"
        />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>
        <h1 className="sr-only">About WAVHub — Programmatic Audio Network Philippines</h1>

        {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
        <section
          className="relative pt-28 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-24 px-6 overflow-hidden"
          style={{ background: 'var(--surface-pit)' }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
          <div className="relative max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-6 px-4 py-1.5 rounded-full"
                style={{
                  background: 'var(--badge-bg-gold)',
                  border: '1px solid var(--badge-border-gold)',
                  color: 'hsl(var(--primary))',
                }}
              >
                {about.hero.badge}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl md:text-5xl font-black mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
            >
              About{' '}
              <span style={{ color: 'hsl(var(--primary))' }}>{about.business.name}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-xl font-semibold mb-4"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              {about.hero.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-base leading-relaxed max-w-3xl"
              style={{ color: 'var(--text-soft)' }}
            >
              {about.hero.description}
            </motion.p>
          </div>
        </section>

        {/* ══ NAP BLOCK ═════════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-10">
                <Building2 size={20} style={{ color: 'hsl(var(--primary))' }} />
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
                >
                  Business Information
                </h2>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* NAP card */}
              <FadeIn delay={0.06}>
                <div
                  className="p-6 rounded-xl h-full flex flex-col gap-5"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-dim)' }}
                  >
                    Name, Address &amp; Contact (NAP)
                  </p>
                  <div className="flex flex-col gap-4">
                    <div>
                      <p className="text-xs font-medium mb-0.5" style={{ color: 'var(--text-faint)' }}>
                        Business Name
                      </p>
                      <p className="text-sm font-bold" style={{ color: 'hsl(var(--foreground))' }}>
                        {about.business.name}
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                      <address className="text-sm not-italic leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                        <span>{about.business.addressStreet}</span><br />
                        <span>{about.business.addressCity}, {about.business.addressRegion} {about.business.addressPostal}</span><br />
                        <span>{about.business.addressCountry}</span>
                      </address>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail size={14} className="shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                      <a
                        href={`mailto:${about.business.email}`}
                        className="text-sm"
                        style={{ color: 'hsl(var(--primary))' }}
                      >
                        {about.business.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe size={14} className="shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                      <a
                        href={about.business.website}
                        className="text-sm"
                        style={{ color: 'hsl(var(--primary))' }}
                      >
                        wavhub.global
                      </a>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Hours + markets */}
              <FadeIn delay={0.1}>
                <div className="flex flex-col gap-5 h-full">
                  <div
                    className="p-6 rounded-xl flex-1"
                    style={{
                      background: 'var(--surface-card)',
                      border: '1px solid var(--card-border)',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-4"
                      style={{ color: 'var(--text-dim)' }}
                    >
                      Business Hours
                    </p>
                    <div className="flex flex-col gap-2">
                      {about.business.hours.map((h) => (
                        <div key={h.id} className="flex items-start gap-2.5">
                          <Clock size={13} className="mt-0.5 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                          <p className="text-sm" style={{ color: 'var(--text-soft)' }}>
                            <span className="font-medium" style={{ color: 'hsl(var(--foreground))' }}>
                              {h.days}:
                            </span>{' '}
                            {h.hours}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    className="p-6 rounded-xl flex-1"
                    style={{
                      background: 'var(--surface-card)',
                      border: '1px solid var(--card-border)',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wider mb-4"
                      style={{ color: 'var(--text-dim)' }}
                    >
                      Markets Served
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {about.business.markets.map((m) => (
                        <span
                          key={m.id}
                          className="text-xs font-semibold px-3 py-1 rounded-full"
                          style={{
                            background: 'var(--badge-bg-gold)',
                            border: '1px solid var(--badge-border-gold)',
                            color: 'hsl(var(--primary))',
                          }}
                        >
                          {m.label}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs mt-3" style={{ color: 'var(--text-faint)' }}>
                      Founded {about.business.founded}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══ CATEGORIES ════════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <Tag size={20} style={{ color: 'hsl(var(--primary))' }} />
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
                >
                  Industry Categories
                </h2>
              </div>
              <p className="text-sm mb-8" style={{ color: 'var(--text-dim)' }}>
                Use these categories when listing WAVHub in AdTech directories, media industry databases,
                and business registries.
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="flex flex-wrap gap-2">
                {about.categories.map((cat) => (
                  <span
                    key={cat.id}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{
                      background: cat.primary ? 'hsl(var(--primary))' : 'var(--surface-card)',
                      border: cat.primary ? 'none' : '1px solid var(--card-border)',
                      color: cat.primary ? 'hsl(var(--primary-foreground))' : 'var(--text-soft)',
                    }}
                  >
                    {cat.label}
                  </span>
                ))}
              </div>
              <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>
                Primary category highlighted. Use "Programmatic Audio Advertising" as the primary
                category in all directory submissions.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ══ PRODUCTS ══════════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <Layers size={20} style={{ color: 'hsl(var(--primary))' }} />
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
                >
                  Products &amp; Platform
                </h2>
              </div>
              <p className="text-sm mb-10" style={{ color: 'var(--text-dim)' }}>
                WAVHub's full product suite for programmatic audio advertising operations.
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {about.products.map((p, i) => (
                <FadeIn key={p.id} delay={i * 0.06}>
                  <div
                    className="p-5 rounded-xl h-full flex flex-col gap-3"
                    style={{
                      background: 'var(--surface-card)',
                      border: '1px solid var(--card-border)',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <div>
                      <p
                        className="text-sm font-bold mb-0.5"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}
                      >
                        {p.name}
                      </p>
                      <p className="text-xs font-medium" style={{ color: 'var(--text-dim)' }}>
                        {p.category}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-soft)' }}>
                      {p.description}
                    </p>
                    <a
                      href={p.url}
                      target={p.external ? '_blank' : undefined}
                      rel={p.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      Learn more <ExternalLink size={11} />
                    </a>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══ SOCIAL PROFILES ═══════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <Globe size={20} style={{ color: 'hsl(var(--primary))' }} />
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
                >
                  Official Profiles &amp; Presence
                </h2>
              </div>
              <p className="text-sm mb-8" style={{ color: 'var(--text-dim)' }}>
                Use these verified links when citing WAVHub in directories, press articles, and partner pages.
              </p>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ownedProfiles.map((profile) => (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target={!profile.href.includes('wavhub.global') ? '_blank' : undefined}
                    rel={!profile.href.includes('wavhub.global') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{
                      background: 'var(--surface-card)',
                      border: '1px solid var(--card-border)',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <ExternalLink size={14} className="mt-0.5 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                        {profile.label}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-faint)' }}>
                        {profile.note}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══ DIRECTORY NOTE ════════════════════════════════════════════════════ */}
        <section className="py-16 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div
                className="flex items-start gap-4 p-6 rounded-xl"
                style={{
                  background: 'var(--surface-card)',
                  border: '1px solid var(--badge-border-gold)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <Radio size={20} className="shrink-0 mt-0.5" style={{ color: 'hsl(var(--primary))' }} />
                <div>
                  <p
                    className="text-sm font-bold mb-2"
                    style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}
                  >
                    Directory Listing Note
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                    {about.directoryNote}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══ CTA ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <h2
                className="text-3xl font-black mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}
              >
                {about.cta.heading}
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-soft)' }}>
                {about.cta.body}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <a
                  href={`mailto:${about.business.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm truncate"
                  style={{
                    background: 'hsl(var(--primary))',
                    color: 'hsl(var(--primary-foreground))',
                  }}
                >
                  <Mail size={16} className="shrink-0" />
                  <span className="truncate">{about.business.email}</span>
                </a>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    color: 'hsl(var(--foreground))',
                  }}
                >
                  Contact Form
                  <ArrowRight size={15} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  );
}
