import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { advertisers } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/advertisers`;

// ─── WAVDesk section watermark ────────────────────────────────────────────────
function WavDeskMark() {
  return (
    <div className="flex justify-end mt-10 lg:mt-14 pointer-events-none select-none">
      <img
        src="/airo-assets/images/pages/advertisers/wavdesk-logo"
        alt=""
        aria-hidden="true"
        className="block h-auto w-auto object-contain"
        style={{ maxHeight: '22px', maxWidth: '60px', opacity: 0.18 }}
        width={60}
        height={22}
        loading="lazy" />
      
    </div>);

}

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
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

export default function AdvertisersPage() {
  return (
    <>
      <Helmet>
        <title>WAVDesk — Programmatic Audio Advertising Philippines | WAVHub</title>
        <meta
          name="description"
          content="WAVDesk is the only programmatic audio buy in the Philippines that activates transit (PITX, MRT-3), digital (272 apps), and retail (Mercury Drug) in a single plan. 762 targeting options. 48-hour brief response." />

        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="WAVDesk — Programmatic Audio Advertising Philippines | WAVHub" />
        <meta
          property="og:description"
          content="WAVDesk activates transit, digital, and retail audio in one programmatic plan — PITX, MRT-3, 272 Philippine apps, and Mercury Drug. Compliance-cleared. Verified delivery." />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAVDesk — Programmatic Audio Advertising Philippines | WAVHub" />
        <meta
          name="twitter:description"
          content="WAVDesk is the only programmatic audio buy in the Philippines covering transit, digital, and retail in one plan. PITX, MRT-3, 272 apps, Mercury Drug." />

        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="WAVDesk, programmatic audio advertising Philippines, audio OOH Philippines, in-store audio advertising, transit audio advertising, retail audio network, PITX advertising, MRT-3 advertising, Mercury Drug advertising" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${pageUrl}#webpage`,
              url: pageUrl,
              name: 'WAVDesk — Programmatic Audio Advertising Philippines | WAVHub',
              description: 'Reach high-intent audiences with WAVHub\'s programmatic audio advertising — inside pharmacies, transit hubs, and retail environments at the exact moment purchase decisions are made.',
              isPartOf: { '@id': `${site}/#website` },
              about: { '@id': `${site}/#organization` },
              dateModified: '2026-10-15'
            },
            {
              '@type': 'Service',
              '@id': `${pageUrl}#service`,
              name: 'Programmatic Audio Advertising — WAVHub',
              serviceType: 'Programmatic Audio Advertising',
              description: 'WAVHub delivers programmatic audio advertising for media agencies and trading desks across 500+ verified locations in the Philippines — pharmacies, transit hubs, and retail environments. Agency-ready inventory with 48-hour brief response, precision scheduling, and verified delivery reporting.',
              provider: { '@id': `${site}/#organization` },
              areaServed: [
              { '@type': 'Country', name: 'Philippines' },
              { '@type': 'Place', name: 'Southeast Asia' }],

              audience: {
                '@type': 'Audience',
                audienceType: 'Media agencies, trading desks, brand advertisers'
              },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'WAVHub Advertising Inventory',
                itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Pharmacy Network Audio Advertising',
                    description: 'In-store audio advertising inside retail pharmacies and drugstores — reaching health-conscious, high-intent shoppers at the point of purchase.'
                  }
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Transit Hub Audio Advertising',
                    description: 'Audio advertising inside bus terminals and transit exchanges — reaching commuters during high-dwell-time moments.'
                  }
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Retail In-Store Audio Advertising',
                    description: 'Programmatic audio campaigns inside retail environments — precision-scheduled to reach shoppers at the moment purchase decisions are made.'
                  }
                }]

              }
            },
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: [
              {
                '@type': 'Question',
                name: 'What is WAVDesk?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk is WAVHub\'s programmatic audio media buying platform for the Philippines. It is the only single media buy that activates three audience environments simultaneously — Commute (PITX and MRT-3), Scroll (272 Philippine apps and websites), and Buy (Mercury Drug branches) — in one coordinated plan with unified targeting, frequency capping, and verified delivery reporting.'
                }
              },
              {
                '@type': 'Question',
                name: 'How does programmatic audio advertising work in the Philippines?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Programmatic audio advertising in the Philippines uses IP-connected audio infrastructure to deliver targeted, scheduled audio ads inside physical environments — transit terminals, rail lines, and retail stores. WAVHub\'s WAVDesk platform automates campaign delivery across PITX, MRT-3, and Mercury Drug locations, with verified playback confirmation for every impression. Media agencies configure targeting parameters — location, daypart, audience profile, category — and the system handles delivery automatically.'
                }
              },
              {
                '@type': 'Question',
                name: 'What is PITX advertising and what formats are available?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'PITX (Philippines Intermodal Transport Exchange) is the country\'s largest intermodal bus terminal. WAVDesk offers three advertising formats at PITX: Terminal Audio (15s, 30s, 45s, and 60s spots at gates, concourses, food court, and rail link), LED Walls (10-second video and display spots across four large screens at Entrance 2, between Gates 1 to 4, and at the LRT-1 link), and Sampling Booths (branded experiential activations on the terminal floor, booked by the day).'
                }
              },
              {
                '@type': 'Question',
                name: 'How does MRT-3 audio advertising work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk delivers 30-second audio ads inside all 72 MRT-3 trains between stations. Campaigns are bought by station, direction, and time of day — so brands can target specific commuter corridors during morning rush, midday, or evening peak. MRT-3 train audio reaches commuters during the ride itself, not just at entry and exit points, and is non-skippable by design.'
                }
              },
              {
                '@type': 'Question',
                name: 'How do media agencies buy WAVHub programmatic audio inventory?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Media agencies and trading desks request a media kit via wavhub.global/contact-us. WAVHub responds within 48 hours with a structured media plan — locations, formats, scheduling logic, and projected impressions — tailored to the agency\'s campaign objectives and target environments.'
                }
              },
              {
                '@type': 'Question',
                name: 'What environments does WAVDesk cover?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk covers three audience environments: Commute — PITX (Philippines Intermodal Transport Exchange) and MRT-3 (Metro Rail Transit Line 3); Scroll — 272 verified Philippine apps and websites, with geo-fencing available within 50 to 200 metres of any MRT-3 station; and Buy — Mercury Drug branches nationwide, the Philippines\' largest pharmacy chain.'
                }
              },
              {
                '@type': 'Question',
                name: 'Is WAVHub inventory available for programmatic buying via DSPs?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. WAVHub\'s WAVTPAS integration gateway connects external DSPs and trading desk platforms to the WAVNetwork AOS™ broadcast infrastructure, enabling programmatic audio buying through existing agency workflows without requiring a platform migration.'
                }
              },
              {
                '@type': 'Question',
                name: 'How many targeting options does WAVDesk offer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk offers 762 targeting options across six dimensions: Location & Environment (180+), Audience & Demographics (140+), Time & Daypart (120+), Category & Brand Safety (160+), Campaign & Delivery (100+), and Integration & Data (62+). Media planners can target by environment type, shopper profile, daypart, product category, frequency cap, and DSP passthrough signals — the same depth as any major digital programmatic platform.'
                }
              },
              {
                '@type': 'Question',
                name: 'Does WAVDesk support pharmacy audio advertising in the Philippines?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. WAVDesk delivers 30-second audio ads inside Mercury Drug branches nationwide — the Philippines\' largest pharmacy chain. Campaigns are compliance-cleared for pharmaceutical, health, and personal care categories via WAVCom before a single impression runs. This makes WAVDesk the most direct path from awareness to purchase for pharma, OTC, and health FMCG brands in the Philippines.'
                }
              },
              {
                '@type': 'Question',
                name: 'What ad formats does WAVDesk support?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk supports six ad formats: Terminal Audio at PITX (15s, 30s, 45s, 60s), LED Walls at PITX (10s video/display), Sampling Booths at PITX (booked by the day), Train Audio on MRT-3 (30s, inside all 72 trains), Retail Pharmacy Audio at Mercury Drug (30s, played between songs), and OpenWeb Ads on smartphones (flexible, across 272 Philippine apps and websites, with optional geo-fencing within 50–200m of MRT-3 stations).'
                }
              },
              {
                '@type': 'Question',
                name: 'What is the minimum campaign budget for WAVDesk?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'WAVDesk works with media agencies on campaign-specific briefs. Contact the team at wavhub.global/contact-us to request a media kit and rate card tailored to your campaign objectives, target environments, and flight dates.'
                }
              }]

            }]

          }).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>

        {/* ══════════════════════════════════════════════════════════════
                 HERO
              ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
          <img
            src="/airo-assets/images/pages/advertisers/hero-bg"
            alt="Advertising strategy team in a modern agency environment"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1920}
            height={900} />
          
          {/* Left-side charcoal scrim — covers text area, fades right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
              'linear-gradient(to right, color-mix(in srgb, var(--surface-pit) 88%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 82%, transparent) 25%, color-mix(in srgb, var(--surface-pit) 62%, transparent) 45%, color-mix(in srgb, var(--surface-pit) 20%, transparent) 65%, transparent 100%)'
            }} />
          
          {/* Bottom fade — anchors text block */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
              'linear-gradient(to top, color-mix(in srgb, var(--surface-pit) 88%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 35%, transparent) 30%, transparent 60%)'
            }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-16 sm:pb-20 lg:pb-28 pt-28 sm:pt-32 lg:pt-40 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' as const }}
              className="max-w-3xl flex flex-col gap-4 sm:gap-6">
              
              <h1
                className="text-4xl xl:text-5xl font-black leading-[1.1] text-white"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {advertisers.hero.headline}
              </h1>
              <p
                className="text-base lg:text-lg leading-relaxed max-w-2xl"
                style={{ color: 'hsl(var(--text-hero))' }}>
                
                {advertisers.hero.subhead}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', boxShadow: 'var(--shadow-gold-lg)' }}>
                  
                  {advertisers.hero.cta_primary}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 VALUE PROPS — SPLIT TEXT + IMAGE
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32 relative overflow-hidden"
          style={{
            background: 'var(--surface-base)',
            borderTop: '1px solid var(--glass-border)',
          }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-gold)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              {/* Left: heading + body */}
              <FadeIn className="flex flex-col gap-6 lg:sticky lg:top-28">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'hsl(var(--primary))' }}>
                  
                  {advertisers.value_props.eyebrow}
                </span>
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}>
                  
                  {advertisers.value_props.heading}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--text-hero))' }}>
                  {advertisers.value_props.body}
                </p>
                <div className="mt-2">
                  <img
                    src="/airo-assets/images/pages/advertisers/brand-reach"
                    alt="Brand reach and audience engagement"
                    className="w-full rounded-xl object-cover"
                    style={{ aspectRatio: '3/2', boxShadow: 'var(--glass-shadow-xl)' }}
                    loading="lazy"
                    width={700}
                    height={467} />
                  
                </div>
              </FadeIn>

              {/* Right: value prop list */}
              <div className="flex flex-col gap-4">
                {advertisers.value_props.items.map((item, idx) =>
                <FadeIn key={item.id} delay={idx * 0.07}>
                    <div
                    className="group flex gap-5 p-7 transition-all duration-200 glass-card"
                    style={{ borderRadius: '12px' }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = 'var(--glass-border-gold)';
                      el.style.boxShadow = 'var(--glass-shadow-gold), var(--glass-inset-gold)';
                      el.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = '';
                      el.style.boxShadow = '';
                      el.style.transform = 'translateY(0)';
                    }}>
                    
                      <CheckCircle2
                      size={20}
                      className="shrink-0 mt-0.5"
                      style={{ color: 'hsl(var(--primary))' }} />
                    
                      <div className="flex flex-col gap-2">
                        <h3
                        className="text-base font-bold text-white"
                        style={{ fontFamily: 'var(--font-heading)' }}>
                        
                          {item.heading}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--white-body))' }}>
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                )}
              </div>
            </div>
            <WavDeskMark />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 AD FORMATS — NUMBERED LIST
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32 relative overflow-hidden"
          style={{
            background: 'var(--surface-raise)',
            borderTop: '1px solid var(--glass-border)',
          }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-gold)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}>
                
                {advertisers.formats.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {advertisers.formats.heading}
              </h2>
            </FadeIn>

            <div className="flex flex-col">
              {advertisers.formats.items.map((item, idx) =>
              <FadeIn key={item.id} delay={idx * 0.06}>
                  <div
                  className="group grid grid-cols-[64px_1fr] lg:grid-cols-[80px_1fr] gap-6 lg:gap-10 py-8 items-start rounded-lg px-4 -mx-4 transition-all duration-200"
                  style={{ borderTop: '1px solid var(--glass-border)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--glass-bg)';
                    e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                  
                    {/* Number */}
                    <span
                    className="text-sm font-bold pt-0.5"
                    style={{ color: 'hsl(var(--primary) / 0.5)', fontFamily: 'var(--font-heading)' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {/* Heading + body */}
                    <div className="flex flex-col gap-2">
                      <h3
                      className="text-base lg:text-lg font-bold text-white group-hover:text-primary transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-heading)' }}>
                        {item.heading}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--white-body))' }}>
                        {item.body}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              )}
              <div style={{ borderTop: '1px solid var(--glass-border)' }} />
            </div>
            <WavDeskMark />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 TARGETING DEPTH — 762 OPTIONS
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: 'var(--surface-base)', borderTop: '1px solid var(--divider-subtle)' }}>
          
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}>
                
                {advertisers.targeting?.eyebrow}
              </span>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <h2
                  className="text-5xl sm:text-6xl font-black leading-none"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>
                  
                  {advertisers.targeting.headline_number}
                  <span
                    className="text-2xl sm:text-3xl font-black text-white ml-3 align-baseline"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                    {advertisers.targeting.headline_suffix}
                  </span>
                </h2>
                <p
                  className="text-base leading-relaxed max-w-xl sm:text-right"
                  style={{ color: 'var(--text-soft)' }}>
                  
                  {advertisers.targeting.subhead}
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {advertisers.targeting.groups.map((group, idx) =>
              <FadeIn key={group.id} delay={idx * 0.06}>
                  <div
                  className="flex flex-col gap-4 p-6 rounded-xl h-full transition-all duration-200"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid var(--card-border)',
                    boxShadow: 'var(--shadow-md), var(--inset-highlight)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--surface-float)';
                    e.currentTarget.style.borderColor = 'var(--targeting-badge-border)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-gold-sm), var(--inset-highlight-gold)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--surface-card)';
                    e.currentTarget.style.borderColor = 'var(--card-border)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md), var(--inset-highlight)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                  
                    <div className="flex items-start justify-between gap-3">
                      <h3
                      className="text-sm font-bold text-white leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}>
                      
                        {group.label}
                      </h3>
                      <span
                      className="text-xs font-black px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        background: 'var(--targeting-badge-bg)',
                        color: 'hsl(var(--primary))',
                        border: '1px solid var(--targeting-badge-border)',
                        fontFamily: 'var(--font-heading)'
                      }}>
                      
                        {group.count}
                      </span>
                    </div>

                  </div>
                </FadeIn>
              )}
            </div>
            <WavDeskMark />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 AGENCY SERVICES & WORKFLOW — MERGED SECTION
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32 relative overflow-hidden"
          style={{
            background: 'var(--surface-raise)',
            borderTop: '1px solid var(--glass-border)',
          }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-blue)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}>
                {advertisers.agency.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}>
                {advertisers.agency.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed max-w-2xl" style={{ color: 'hsl(var(--text-soft))' }}>
                {advertisers.agency.subhead}
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {advertisers.agency.steps.map((step, idx) =>
              <FadeIn key={step.id} delay={idx * 0.08}>
                  <div
                  className="flex flex-col gap-5 p-8 h-full transition-all duration-200 glass-card"
                  style={{ borderRadius: '14px' }}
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
                  }}>
                  
                    <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                    style={{
                      background: 'var(--icon-badge-gold-bg)',
                      color: 'hsl(var(--primary))',
                      fontFamily: 'var(--font-heading)',
                      boxShadow: 'var(--icon-badge-gold-shadow)',
                      border: '1px solid var(--icon-badge-gold-border)'
                    }}>
                      {step.number}
                    </div>
                    <h3
                    className="text-base font-bold text-white"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                      {step.heading}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: 'hsl(var(--white-body))' }}>
                      {step.body}
                    </p>
                  </div>
                </FadeIn>
              )}
            </div>
            <WavDeskMark />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 HOW TO BUY
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{
            background: 'var(--surface-base)',
            borderTop: '1px solid hsl(var(--divider-subtle))',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            {/* Heading */}
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {advertisers.how_to_buy.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {advertisers.how_to_buy.heading}
              </h2>
            </FadeIn>

            {/* Three buying options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px mb-12"
              style={{
                border: '1px solid hsl(var(--divider-subtle))',
                borderRadius: '14px',
                overflow: 'hidden',
                background: 'hsl(var(--divider-subtle))',
              }}
            >
              {advertisers.how_to_buy.options.map((opt, idx) => (
                <FadeIn key={opt.id} delay={idx * 0.08}>
                  <div
                    className="flex flex-col gap-4 px-8 py-10 h-full"
                    style={{ background: 'var(--surface-card)' }}
                  >
                    <span
                      className="text-xs font-semibold"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {opt.audience}
                    </span>
                    <h3
                      className="text-base font-black text-white leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {opt.heading}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'hsl(var(--white-body))' }}
                    >
                      {opt.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Five-step workflow strip */}
            <FadeIn delay={0.1}>
              <div
                className="grid grid-cols-1 sm:grid-cols-5 gap-px"
                style={{
                  border: '1px solid hsl(var(--divider-subtle))',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: 'hsl(var(--divider-subtle))',
                }}
              >
                {advertisers.how_to_buy.steps.map((s, idx) => (
                  <div
                    key={s.id}
                    className="flex flex-col gap-2 sm:gap-3 px-5 sm:px-6 py-5 sm:py-7"
                    style={{ background: 'var(--surface-raise)' }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {s.step}
                    </span>
                    <p
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {s.heading}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'hsl(var(--white-body))' }}
                    >
                      {s.body}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 TARGETING & SPECS
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28"
          style={{
            background: 'var(--surface-base)',
            borderTop: '1px solid hsl(var(--divider-subtle))',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

              {/* Left — Targeting chips */}
              <FadeIn className="flex flex-col gap-6">
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'hsl(var(--primary))' }}
                  >
                    {advertisers.targeting_specs.targeting_eyebrow}
                  </span>
                  <h2
                    className="text-xl lg:text-2xl font-black text-white mt-3 leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {advertisers.targeting_specs.targeting_heading}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {advertisers.targeting_specs.targeting_chips.map((chip) => (
                    <span
                      key={chip.id}
                      className="text-sm px-4 py-2 rounded-full"
                      style={{
                        background: 'var(--surface-card)',
                        color: 'hsl(var(--white-body))',
                        border: '1px solid hsl(var(--divider-subtle))',
                      }}
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </FadeIn>

              {/* Right — Audio creative specs table */}
              <FadeIn delay={0.1} className="flex flex-col gap-6">
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'hsl(var(--primary))' }}
                  >
                    {advertisers.targeting_specs.specs_eyebrow}
                  </span>
                  <h2
                    className="text-xl lg:text-2xl font-black text-white mt-3 leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {advertisers.targeting_specs.specs_heading}
                  </h2>
                </div>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{ border: '1px solid hsl(var(--divider-subtle))' }}
                >
                  {advertisers.targeting_specs.specs_rows.map((row, idx) => (
                    <div
                      key={row.id}
                      className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] gap-3 sm:gap-4 px-4 sm:px-6 py-4"
                      style={{
                        borderTop: idx === 0 ? 'none' : '1px solid hsl(var(--divider-subtle))',
                        background: idx % 2 === 0 ? 'var(--surface-card)' : 'var(--surface-raise)',
                      }}
                    >
                      <span
                        className="text-xs font-mono pt-0.5"
                        style={{ color: 'hsl(var(--white-muted))' }}
                      >
                        {row.label}
                      </span>
                      <span
                        className="text-sm leading-snug text-white"
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeIn>

            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 FAQ — WHAT PLANNERS ASK FIRST
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28"
          style={{
            background: 'var(--surface-pit)',
            borderTop: '1px solid hsl(var(--divider-subtle))',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Header */}
            <FadeIn className="mb-12">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {advertisers.faq.eyebrow}
              </span>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mt-3 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {advertisers.faq.heading}
              </h2>
            </FadeIn>

            {/* Two-column grid of Q&A cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {advertisers.faq.items.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.07}>
                  <div
                    className="rounded-xl p-6 h-full flex flex-col gap-3 glass-card transition-all duration-200"
                    onMouseEnter={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = 'var(--glass-border-gold)';
                      el.style.boxShadow = 'var(--glass-shadow-gold), var(--glass-inset-gold)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget;
                      el.style.borderColor = '';
                      el.style.boxShadow = '';
                    }}
                  >
                    {/* Gold question number */}
                    <span
                      className="text-xs font-mono font-bold"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className="text-base font-bold text-white leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {item.question}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'hsl(var(--white-body))' }}
                    >
                      {item.answer}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
                 CTA BAND
              ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28 relative overflow-hidden"
          style={{ background: 'var(--surface-base)', borderTop: '1px solid var(--glass-border)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--section-glow-gold)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
            <FadeIn>
              <div
                className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 p-8 sm:p-10 lg:p-14 glass-card"
                style={{ borderRadius: '20px' }}>
                
              <div className="max-w-2xl flex flex-col gap-4">
                {/* WAVDesk logo in CTA band */}
                <img
                    src="/airo-assets/images/pages/advertisers/wavdesk-logo"
                    alt="WAVDesk"
                    className="block h-auto w-auto object-contain mb-1"
                    style={{ maxHeight: '32px', maxWidth: '72px', opacity: 0.70 }}
                    width={72}
                    height={32}
                    loading="lazy" />
                  
                <h2
                    className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                  {advertisers.cta_band.heading}
                </h2>
                <p className="text-base" style={{ color: 'hsl(var(--text-hero))' }}>
                  {advertisers.cta_band.body}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                    style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))', boxShadow: 'var(--shadow-gold-lg)' }}>
                    
                  {advertisers.cta_band.cta_primary}
                  <ArrowRight size={15} />
                </Link>
              </div>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>);

}