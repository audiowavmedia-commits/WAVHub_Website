import { press } from 'virtual:content';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Mail, Globe, Radio, ExternalLink, MapPin, Quote } from 'lucide-react';

const site = 'https://wavhub.global';
const pageUrl = `${site}/press`;

const orgDescription =
  "WAVHub™ is the Philippines' only programmatic audio advertising network built for media agencies and trading desks. The platform delivers data-driven, location-specific audio campaigns across 500+ verified retail pharmacies, transit hubs, and in-store networks.";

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
      className={className}>
      {children}
    </motion.div>
  );
}

export default function PressPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Press & Media Kit — WAVHub Programmatic Audio Network',
        description:
          "Official press kit for WAVHub — the Philippines' programmatic audio advertising network. Contact our media team.",
        isPartOf: { '@id': `${site}/#website` },
        about: { '@id': `${site}/#organization` },
        dateModified: '2026-10-21',
      },
      {
        '@type': 'Organization',
        '@id': `${site}/#organization`,
        name: 'WAVHub',
        url: `${site}/`,
        logo: `${site}/assets/June 2025 WAV.jpg`,
        foundingDate: '2024',
        description: orgDescription,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '118 Brgy. Ulat, Silang, Cavite 4118, Philippines',
          addressLocality: 'Silang',
          addressRegion: 'Cavite',
          postalCode: '4118',
          addressCountry: 'PH',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Press',
          email: 'inquire@wav.global',
          url: `${site}/contact-us`,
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
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Press &amp; Media Kit — WAVHub | Programmatic Audio Network Philippines</title>
        <meta
          name="description"
          content="Official press kit for WAVHub — the Philippines' only programmatic audio network for media agencies. Latest press releases and media contact."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Press &amp; Media Kit — WAVHub | Programmatic Audio Network Philippines" />
        <meta
          property="og:description"
          content="Official press kit for WAVHub — the Philippines' programmatic audio network. Latest press releases and media contact."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Press &amp; Media Kit — WAVHub" />
        <meta name="twitter:description" content="Official press kit for WAVHub — the Philippines' programmatic audio network for media agencies." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta
          name="keywords"
          content="WAVHub press kit, programmatic audio Philippines press, AdTech Philippines media kit, WAVHub media contact, audio advertising Philippines"
        />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>
        <h1 className="sr-only">WAVHub Press &amp; Media Kit — Programmatic Audio Network Philippines</h1>

        {/* ══ NEWS / PRESS RELEASES ══════════════════════════════════════════════ */}
        <section className="pt-36 pb-20 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
                style={{
                  background: 'var(--badge-bg-gold)',
                  border: '1px solid var(--badge-border-gold)',
                  color: 'hsl(var(--primary))',
                }}>
                {press.news.sectionLabel}
              </span>
              <h2
                className="text-4xl font-black mb-10"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {press.news.heading}
              </h2>
            </FadeIn>

            {press.news.items.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.08}>
                <article
                  className="rounded-2xl overflow-hidden mb-8"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    boxShadow: 'var(--shadow-lg)',
                  }}>
                  {/* Article header */}
                  <div
                    className="px-5 sm:px-8 py-5 flex flex-wrap items-center gap-3 sm:gap-4"
                    style={{
                      borderBottom: '1px solid var(--card-border)',
                      background: 'var(--surface-raise)',
                    }}>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                      style={{
                        background: 'var(--badge-bg-gold)',
                        border: '1px solid var(--badge-border-gold)',
                        color: 'hsl(var(--primary))',
                      }}>
                      {item.category}
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-dim)' }}>
                      {item.date}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 text-xs"
                      style={{ color: 'var(--text-faint)' }}>
                      <MapPin size={12} />
                      <span>{item.location}</span>
                    </span>
                  </div>

                  {/* Article body */}
                  <div className="px-5 sm:px-8 py-6 sm:py-8">
                    <h3
                      className="text-lg sm:text-xl font-black mb-3 leading-snug"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {item.headline}
                    </h3>
                    <p
                      className="text-sm font-semibold mb-5"
                      style={{ color: 'hsl(var(--primary))' }}>
                      {item.summary}
                    </p>
                    <p
                      className="text-sm leading-relaxed mb-8"
                      style={{ color: 'var(--text-soft)' }}>
                      {item.body}
                    </p>

                    {/* Pull quote */}
                    <blockquote
                      className="relative pl-6 py-4 mb-8 rounded-r-xl"
                      style={{
                        borderLeft: '3px solid hsl(var(--primary))',
                        background: 'var(--surface-raise)',
                      }}>
                      <Quote
                        size={18}
                        className="absolute top-4 right-5 opacity-20"
                        style={{ color: 'hsl(var(--primary))' }}
                      />
                      <p
                        className="text-sm leading-relaxed italic mb-2"
                        style={{ color: 'hsl(var(--foreground))' }}>
                        {item.quote}
                      </p>
                      <cite
                        className="text-xs font-semibold not-italic"
                        style={{ color: 'var(--text-dim)' }}>
                        {item.quoteAttribution}
                      </cite>
                    </blockquote>

                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: 'hsl(var(--primary))' }}>
                      <span>{item.sourceLabel}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ══ MEDIA CONTACT ═════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
                style={{ background: 'var(--icon-bg-gold)', boxShadow: 'var(--icon-glow-gold)' }}>
                <Radio size={24} style={{ color: 'hsl(var(--primary))' }} />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-black mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {press.contact.heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed mb-8" style={{ color: 'var(--text-soft)' }}>
                {press.contact.body}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <a
                  href={`mailto:${press.contact.email}?subject=Press%20Inquiry%20%E2%80%94%20WAVHub`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm"
                  style={{
                    background: 'hsl(var(--primary))',
                    color: 'hsl(var(--primary-foreground))',
                  }}>
                  <Mail size={16} />
                  <span>{press.contact.email}</span>
                </a>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    color: 'hsl(var(--foreground))',
                  }}>
                  <span>{press.contact.ctaSecondary}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
                {press.contact.links.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm"
                    style={{ color: 'var(--text-dim)' }}>
                    <Globe size={14} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  );
}
