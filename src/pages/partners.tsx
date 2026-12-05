import { partners } from 'virtual:content';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import {
  ArrowRight,
  Mail,
  Building2,
  Radio,
  Network,
  ShoppingBag,
  Zap,
  CheckCircle2,
  Globe,
  Users } from
'lucide-react';

const site = 'https://wavhub.global';
const pageUrl = `${site}/partners`;

function FadeIn({
  children,
  delay = 0,
  className = ''




}: {children: React.ReactNode;delay?: number;className?: string;}) {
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
    </motion.div>);

}

const partnerTypesMeta = [
{
  icon: Building2
},
{
  icon: Network
},
{
  icon: ShoppingBag
},
{
  icon: Radio
},
{
  icon: Zap
},
{
  icon: Users
}];


export default function PartnersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: 'Partner with WAVHub — Programmatic Audio Network Philippines',
      description:
      "Partner with WAVHub — the Philippines' programmatic audio network for media agencies, trading desks, retail networks, and AdTech platforms.",
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#organization` },
      dateModified: '2026-09-28'
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#partnership-service`,
      name: 'WAVHub Partner Programme',
      description:
      "WAVHub's partner programme connects media agencies, trading desks, retail networks, OOH operators, AdTech platforms, and creative studios to the Philippines' programmatic audio advertising ecosystem.",
      provider: { '@id': `${site}/#organization` },
      areaServed: [
      { '@type': 'Country', name: 'Philippines' },
      { '@type': 'Place', name: 'Philippines' }],

      url: pageUrl
    }]

  };

  return (
    <>
      <Helmet>
        <title>Partner with WAVHub — Programmatic Audio Network Philippines</title>
        <meta
          name="description"
          content="Partner with WAVHub — the Philippines' only programmatic audio network. Media agencies, trading desks, retail networks, OOH operators, and AdTech platforms welcome." />
        
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Partner with WAVHub — Programmatic Audio Network Philippines" />
        <meta
          property="og:description"
          content="Join the WAVHub partner ecosystem — media agencies, trading desks, retail networks, and AdTech platforms building the programmatic audio channel in the Philippines." />
        
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Partner with WAVHub — Programmatic Audio Network Philippines" />
        <meta
          name="twitter:description"
          content="Join the WAVHub partner ecosystem — media agencies, trading desks, retail networks, and AdTech platforms." />
        
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta
          name="keywords"
          content="WAVHub partner, programmatic audio partner Philippines, AdTech partner Philippines, media agency audio network partner, in-location audio partner, trading desk audio Philippines" />
        
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      </Helmet>
      <main style={{ background: 'var(--surface-pit)' }}>
        <h1 className="sr-only">Partner with WAVHub — Programmatic Audio Network Philippines</h1>

        {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
        <section
          className="relative pt-40 pb-24 px-6 sm:px-10 lg:px-24 overflow-hidden"
          style={{ background: 'var(--surface-pit)' }}>
          
          {/* Photo — anchored bottom-right on desktop, shrunk so the subject stays clear of the text */}
          <div className="absolute inset-0 lg:inset-y-auto lg:bottom-0 lg:right-0 lg:left-auto lg:h-[72%]">
            <img
              src="/airo-assets/images/pages/partners/hero-bg"
              alt="Partner manager working on a laptop"
              className="h-full w-full object-cover lg:w-auto lg:max-w-none"
              style={{ objectPosition: '70% center' }}
              loading="eager"
              fetchPriority="high"
              width={1536}
              height={864} />
            {/* Dark overlay — 25% over the photo */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'color-mix(in srgb, var(--surface-pit) 25%, transparent)'
              }} />
            {/* Edge fades — melt the photo into the dark background on all sides */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: [
                  // Wash: fully dark at the left edge, dissolving rightward —
                  // her shoulders and body fade into the background, face stays clear
                  'linear-gradient(to right, var(--surface-pit) 0%, color-mix(in srgb, var(--surface-pit) 96%, transparent) 18%, color-mix(in srgb, var(--surface-pit) 72%, transparent) 42%, color-mix(in srgb, var(--surface-pit) 28%, transparent) 60%, transparent 78%)',
                  'linear-gradient(to top, var(--surface-pit) 0%, transparent 22%)',
                  'linear-gradient(to bottom, var(--surface-pit) 0%, transparent 22%)'
                ].join(', ')
              }} />
          </div>
          
          {/* Left scrim (mobile/tablet) — dark over the text side */}
          <div
            className="absolute inset-0 pointer-events-none lg:hidden"
            style={{
              background:
              'linear-gradient(to right, color-mix(in srgb, var(--surface-pit) 90%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 78%, transparent) 30%, color-mix(in srgb, var(--surface-pit) 45%, transparent) 55%, color-mix(in srgb, var(--surface-pit) 10%, transparent) 80%, transparent 100%)'
            }} />
          
          {/* Bottom fade — anchors the text block */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
              'linear-gradient(to top, color-mix(in srgb, var(--surface-pit) 85%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 30%, transparent) 35%, transparent 60%)'
            }} />
          
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
              'linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)',
              backgroundSize: '64px 64px'
            }} />
          
          <div className="relative max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}>
              
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-6 px-4 py-1.5 rounded-full"
                style={{
                  background: 'var(--badge-bg-gold)',
                  border: '1px solid var(--badge-border-gold)',
                  color: 'hsl(var(--primary))'
                }}>
                
                Partner Ecosystem
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl font-black mb-6 leading-tight max-w-xl"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              
              Build the Programmatic{' '}
              <span style={{ color: 'hsl(var(--primary))' }}>Audio Channel</span>{' '}
              Together
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg leading-relaxed max-w-xl mb-10"
              style={{ color: 'var(--text-soft)' }}>
              
              WAVHub is the Philippines' only programmatic audio network built for agency buying.
              We partner with media agencies, trading desks, retail networks, OOH operators, and
              AdTech platforms to grow the in-location audio advertising ecosystem across the
              Philippines — 100% ready and scalable from day one.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4">
              
              <a
                href="mailto:inquire@wav.global?subject=Partnership%20Inquiry%20%E2%80%94%20WAVHub"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm"
                style={{
                  background: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))'
                }}>
                
                <Mail size={16} />
                Partner Inquiry
              </a>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm"
                style={{
                  background: 'var(--surface-card)',
                  border: '1px solid var(--card-border)',
                  color: 'hsl(var(--foreground))'
                }}>
                
                Contact Form
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ══ WHY PARTNER STATS ═════════════════════════════════════════════════ */}
        <section className="py-16 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {partners.whyPartner.map((item, i) =>
              <FadeIn key={item.stat} delay={i * 0.07}>
                  <div
                  className="p-6 rounded-xl text-center"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    boxShadow: 'var(--shadow-md)'
                  }}>
                  
                    <p
                    className="text-3xl font-black mb-1"
                    style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>
                    
                      {item.stat}
                    </p>
                    <p
                    className="text-sm font-semibold mb-2"
                    style={{ color: 'hsl(var(--foreground))' }}>
                    
                      {item.label}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                      {item.detail}
                    </p>
                  </div>
                </FadeIn>
              )}
            </div>
          </div>
        </section>

        {/* ══ PARTNER TYPES ═════════════════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <h2
                className="text-2xl font-bold mb-3"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                Who We Partner With
              </h2>
              <p className="text-sm mb-12" style={{ color: 'var(--text-dim)' }}>
                WAVHub works with partners across the full programmatic audio supply chain — from
                demand to network to technology.
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {partners.partnerTypes.map((pt, i) => {
                const Icon = partnerTypesMeta[i].icon;
                return (
                  <FadeIn key={pt.title} delay={i * 0.07}>
                    <div
                      className="p-6 rounded-xl h-full flex flex-col gap-4"
                      style={{
                        background: 'var(--surface-card)',
                        border: '1px solid var(--card-border)',
                        boxShadow: 'var(--shadow-md)'
                      }}>
                      
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: 'var(--icon-bg-gold)' }}>
                          
                          <Icon size={18} style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <div>
                          <p
                            className="text-base font-bold mb-1"
                            style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                            
                            {pt.title}
                          </p>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                            {pt.description}
                          </p>
                        </div>
                      </div>
                      <ul className="flex flex-col gap-2 pl-14">
                        {pt.benefits.map((b) =>
                        <li key={b} className="flex items-start gap-2">
                            <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0"
                            style={{ color: 'hsl(var(--primary))' }} />
                          
                            <span className="text-xs leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                              {b}
                            </span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </FadeIn>);

              })}
            </div>
          </div>
        </section>

        {/* ══ INTEGRATION CAPABILITIES ══════════════════════════════════════════ */}
        <section className="py-20 px-6" style={{ background: 'var(--surface-base)' }}>
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-3">
                <Zap size={20} style={{ color: 'hsl(var(--primary))' }} />
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  
                  Integration Capabilities
                </h2>
              </div>
              <p className="text-sm mb-10" style={{ color: 'var(--text-dim)' }}>
                WAVHub's technology stack is built for partner integration at every layer of the
                programmatic audio supply chain.
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {partners.integrationCapabilities.map((cap, i) =>
              <FadeIn key={cap} delay={i * 0.05}>
                  <div
                  className="flex items-start gap-3 p-4 rounded-lg"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)'
                  }}>
                  
                    <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'hsl(var(--primary))' }} />
                  
                    <span className="text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                      {cap}
                    </span>
                  </div>
                </FadeIn>
              )}
            </div>
          </div>
        </section>

        {/* ══ PARTNER CTA ═══════════════════════════════════════════════════════ */}
        <section className="py-24 px-6" style={{ background: 'var(--surface-pit)' }}>
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
                style={{ background: 'var(--icon-bg-gold)', boxShadow: 'var(--icon-glow-gold)' }}>
                
                <Globe size={24} style={{ color: 'hsl(var(--primary))' }} />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-black mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                Ready to Partner?
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-soft)' }}>
                Whether you're a media agency looking to add programmatic audio to your plan, a
                retail network ready to monetise your audio environment, or an AdTech platform
                seeking Philippines market access — we want to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                <a
                  href="mailto:inquire@wav.global?subject=Partnership%20Inquiry%20%E2%80%94%20WAVHub"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm"
                  style={{
                    background: 'hsl(var(--primary))',
                    color: 'hsl(var(--primary-foreground))'
                  }}>
                  
                  <Mail size={16} />
                  inquire@wav.global
                </a>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-sm"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    color: 'hsl(var(--foreground))'
                  }}>
                  
                  Submit a Brief
                  <ArrowRight size={15} />
                </Link>
              </div>
              <p className="text-xs mt-6" style={{ color: 'var(--text-faint)' }}>
                WAVHub is the Philippines' programmatic audio network for agency buys.{' '}
                <a href={site} style={{ color: 'hsl(var(--primary))' }}>
                  wavhub.global
                </a>
              </p>
            </FadeIn>
          </div>
        </section>
      </main>
    </>);

}