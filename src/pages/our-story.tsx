import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { our_story } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/our-story`;

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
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

export default function OurStoryPage() {
  return (
    <>
      <Helmet>
        <title>Our Story — The Mission Behind WAVHub | Programmatic Audio Network</title>
        <meta
          name="description"
          content="WAVHub was built to close the gap in programmatic audio advertising — bringing precision in-location audio campaigns to pharmacies, transit hubs, and retail networks."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Our Story — The Mission Behind WAVHub | Programmatic Audio Network" />
        <meta
          property="og:description"
          content="From a belief that in-location audio deserved better infrastructure — to a full-stack programmatic audio platform serving transit and retail networks. This is the WAVHub story."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Story — The Mission Behind WAVHub | Programmatic Audio Network" />
        <meta name="twitter:description" content="From a belief that in-location audio deserved better — to a full-stack programmatic audio platform for transit and retail networks." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="WAVHub story, programmatic audio network Philippines, audio advertising startup, in-location audio history, WAVHub founders" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: 'Our Story — How WAVHub Was Built | WAVHub',
            description: 'WAVHub was founded to close the gap in programmatic audio for physical environments — pharmacies, transit hubs, and retail floors. This is how it started.',
            isPartOf: { '@id': `${site}/#website` },
            about: { '@id': `${site}/#organization` },
            dateModified: '2026-08-06',
          }).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>

        {/* ══════════════════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
          <img
            src="/airo-assets/images/pages/our-story/hero-bg"
            alt="City skyline at night — the environments WAVHub operates in"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={1920}
            height={900}
          />
          {/* Left-side charcoal scrim — covers text area, fades right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, color-mix(in srgb, var(--surface-pit) 85%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 80%, transparent) 35%, color-mix(in srgb, var(--surface-pit) 60%, transparent) 55%, color-mix(in srgb, var(--surface-pit) 12%, transparent) 75%, transparent 100%)',
            }}
          />
          {/* Bottom fade — anchors text block */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, color-mix(in srgb, var(--surface-pit) 88%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 35%, transparent) 30%, transparent 60%)',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-20 lg:pb-28 pt-40 w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' as const }}
              className="max-w-3xl flex flex-col gap-6"
            >
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#f5c518' }}
              >
                {our_story.hero.eyebrow}
              </span>
              <h1
                className="text-4xl xl:text-5xl font-black leading-[1.1] text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {our_story.hero.headline}
              </h1>
              <p
                className="text-base lg:text-lg leading-relaxed max-w-2xl"
                style={{ color: 'rgba(255,255,255,0.88)' }}
              >
                {our_story.hero.subhead}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            ORIGIN — SPLIT TEXT + PORTRAIT
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{
            background: 'var(--surface-base)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <FadeIn className="flex flex-col gap-7">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: '#f5c518' }}
                >
                  {our_story.origin.eyebrow}
                </span>
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {our_story.origin.heading}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {our_story.origin.body1}
                </p>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {our_story.origin.body2}
                </p>
                <p className="text-base leading-relaxed font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  {our_story.origin.body3}
                </p>
              </FadeIn>

              {/* Portrait */}
              <FadeIn delay={0.15}>
                <div
                  className="relative rounded-2xl overflow-hidden"
                  style={{
                    aspectRatio: '4/5',
                    boxShadow: '0 24px 64px 0 rgba(0,0,0,0.8), 0 0 0 1px rgba(245,197,24,0.12)',
                  }}
                >
                  <img
                    src="/airo-assets/images/pages/our-story/founder-portrait"
                    alt="WAVHub founder"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width={560}
                    height={700}
                  />
                  {/* Gold inset glow */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(245,197,24,0.15)' }}
                  />
                  {/* Bottom gradient for legibility */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(34,34,34,0.62), transparent)' }}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            MISSION — FULL-WIDTH STATEMENT
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: 'var(--surface-raise)', borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn>
              <div
                className="rounded-2xl p-10 lg:p-16 flex flex-col gap-6"
                style={{
                  background: 'var(--surface-card)',
                  border: '1px solid rgba(245,197,24,0.18)',
                  boxShadow: 'var(--shadow-xl), var(--inset-highlight-gold)',
                  borderRadius: '16px',
                }}
              >
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: '#f5c518' }}
                >
                  {our_story.mission.eyebrow}
                </span>
                <blockquote
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight max-w-4xl"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  "{our_story.mission.heading}"
                </blockquote>
                <p className="text-base leading-relaxed max-w-2xl" style={{ color: 'rgba(255,255,255,0.78)' }}>
                  {our_story.mission.body}
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            AUDIO WAVE IMAGE BREAK
        ══════════════════════════════════════════════════════════════ */}
        <FadeIn>
          <div
            className="relative overflow-hidden"
            style={{ height: '280px', boxShadow: '0 24px 64px 0 rgba(0,0,0,0.7)' }}
          >
            <img
              src="/airo-assets/images/pages/our-story/audio-wave"
              alt="Audio waveform — the technology behind WAVHub"
              className="w-full h-full object-cover"
              loading="lazy"
              width={1920}
              height={280}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'rgba(34,34,34,0.48)' }}
            />
          </div>
        </FadeIn>

        {/* ══════════════════════════════════════════════════════════════
            VALUES — NUMBERED LIST
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{
            background: 'var(--surface-base)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#f5c518' }}
              >
                {our_story.values.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {our_story.values.heading}
              </h2>
            </FadeIn>

            <div className="flex flex-col">
              {our_story.values.items.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.06}>
                  <div
                    className="group grid grid-cols-[64px_1fr] lg:grid-cols-[80px_1fr_1fr] gap-6 lg:gap-10 py-8 rounded-lg px-4 -mx-4 transition-all duration-200"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--surface-card)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span
                      className="text-sm font-bold pt-0.5"
                      style={{ color: 'rgba(245,197,24,0.5)', fontFamily: 'var(--font-heading)' }}
                    >
                      {item.number}
                    </span>
                    <h3
                      className="text-base lg:text-lg font-bold text-white group-hover:text-[#f5c518] transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {item.heading}
                    </h3>
                    {/* Body — desktop */}
                    <p
                      className="hidden lg:block text-sm leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.75)' }}
                    >
                      {item.body}
                    </p>
                    {/* Body — mobile */}
                    <p
                      className="lg:hidden col-start-2 text-sm leading-relaxed -mt-4"
                      style={{ color: 'rgba(255,255,255,0.75)' }}
                    >
                      {item.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />
            </div>
          </div>
        </section>



        {/* ══════════════════════════════════════════════════════════════
            CTA BAND
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28"
          style={{ background: 'var(--surface-raise)', borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn>
              <div
                className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 p-10 lg:p-14"
                style={{
                  background: 'var(--surface-card)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  boxShadow: 'var(--shadow-xl), var(--inset-highlight)',
                  borderRadius: '16px',
                }}
              >
              <div className="max-w-2xl flex flex-col gap-4">
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {our_story.cta_band.heading}
                </h2>
                <p className="text-base" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {our_story.cta_band.body}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-opacity hover:opacity-90"
                  style={{
                    background: '#f5c518',
                    color: '#0a0a0a',
                    boxShadow: '0 4px 20px 0 rgba(245,197,24,0.4)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 6px 28px 0 rgba(245,197,24,0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 20px 0 rgba(245,197,24,0.4)';
                  }}
                >
                  {our_story.cta_band.cta_primary}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/advertisers"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-colors"
                  style={{ color: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.55)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.78)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.55)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
                  }}
                >
                  {our_story.cta_band.cta_secondary}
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
