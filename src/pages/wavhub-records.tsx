import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Music2 } from 'lucide-react';
import { wavhub_records } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/wavhub-records`;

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

export default function WAVHubRecordsPage() {
  return (
    <>
      <Helmet>
        <title>WAVHub™ Records — Music Publishing & Artist Development | WAVHub</title>
        <meta
          name="description"
          content="WAVHub™ Records is the music publishing and artist development arm of WAVHub — placing original music and emerging talent directly into 500+ physical network locations."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="WAVHub™ Records — Where the Network Meets the Artist" />
        <meta
          property="og:description"
          content="A record label built inside a media network. Original music, artist development, and licensing for in-location audio environments."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAVHub™ Records — Where the Network Meets the Artist" />
        <meta
          name="twitter:description"
          content="A record label built inside a media network. Original music, artist development, and licensing for in-location audio."
        />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="WAVHub Records, music publishing Philippines, artist development audio network, in-location music licensing, original music advertising" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: 'WAVHub™ Records — Music Publishing & Artist Development | WAVHub',
            description: 'WAVHub™ Records is the music publishing and artist development arm of WAVHub — placing original music and emerging talent directly into 500+ physical network locations.',
            isPartOf: { '@id': `${site}/#website` },
            about: { '@id': `${site}/#organization` },
            dateModified: '2026-07-25',
          }).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: '#0a0a0a' }}>

        {/* ══════════════════════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
          <img
            src="/airo-assets/images/pages/wavhub-records/hero-bg"
            alt="Professional recording studio — the home of WAVHub™ Records"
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
                'linear-gradient(to right, color-mix(in srgb, var(--surface-pit) 88%, transparent) 0%, color-mix(in srgb, var(--surface-pit) 82%, transparent) 25%, color-mix(in srgb, var(--surface-pit) 62%, transparent) 45%, color-mix(in srgb, var(--surface-pit) 20%, transparent) 65%, transparent 100%)',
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
              {/* Eyebrow with music icon */}
              <div className="flex items-center gap-2">
                <Music2 size={14} style={{ color: '#f5c518' }} />
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: '#f5c518' }}
                >
                  {wavhub_records.hero.eyebrow}
                </span>
              </div>
              <h1
                className="text-4xl xl:text-5xl font-black leading-[1.1] text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {wavhub_records.hero.headline}
              </h1>
              <p
                className="text-base lg:text-lg leading-relaxed max-w-2xl"
                style={{ color: 'rgba(255,255,255,0.88)' }}
              >
                {wavhub_records.hero.subhead}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#f5c518', color: '#0a0a0a' }}
                >
                  {wavhub_records.hero.cta_primary}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact-us"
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
                  {wavhub_records.hero.cta_secondary}
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            INTRO — SPLIT TEXT + STUDIO IMAGE
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: '#0f0f0f', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <FadeIn className="flex flex-col gap-7">
                <span
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: '#f5c518' }}
                >
                  {wavhub_records.intro.eyebrow}
                </span>
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {wavhub_records.intro.heading}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {wavhub_records.intro.body1}
                </p>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {wavhub_records.intro.body2}
                </p>
                <p
                  className="text-base leading-relaxed font-semibold border-l-2 pl-5"
                  style={{ color: 'rgba(255,255,255,0.85)', borderColor: '#f5c518' }}
                >
                  {wavhub_records.intro.body3}
                </p>
              </FadeIn>

              {/* Studio session image */}
              <FadeIn delay={0.15}>
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src="/airo-assets/images/pages/wavhub-records/studio-session"
                    alt="Music producer in studio session"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(245,197,24,0.12)' }}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            PILLARS — NUMBERED LIST (TTD-STYLE)
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#f5c518' }}
              >
                {wavhub_records.pillars.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {wavhub_records.pillars.heading}
              </h2>
            </FadeIn>

            <div className="flex flex-col">
              {wavhub_records.pillars.items.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.06}>
                  <div
                    className="group grid grid-cols-[64px_1fr] lg:grid-cols-[80px_220px_1fr] gap-6 lg:gap-10 py-8"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    {/* Number */}
                    <span
                      className="text-sm font-bold pt-0.5"
                      style={{ color: 'rgba(245,197,24,0.5)', fontFamily: 'var(--font-heading)' }}
                    >
                      {item.number}
                    </span>
                    {/* Heading */}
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
            WHY — STAT BAND + ARTIST IMAGE
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: '#0f0f0f', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Artist performance image */}
              <FadeIn>
                <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <img
                    src="/airo-assets/images/pages/wavhub-records/artist-performance"
                    alt="Artist performing live on stage"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width={900}
                    height={600}
                  />
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(245,197,24,0.12)' }}
                  />
                  {/* Bottom gradient */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(34,34,34,0.55), transparent)' }}
                  />
                </div>
              </FadeIn>

              {/* Stats + body */}
              <FadeIn delay={0.12} className="flex flex-col gap-8">
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: '#f5c518' }}
                  >
                    {wavhub_records.why.eyebrow}
                  </span>
                  <h2
                    className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {wavhub_records.why.heading}
                  </h2>
                </div>

                {/* Stat counters */}
                <div
                  className="grid grid-cols-3 gap-px"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  {wavhub_records.why.stats.map((stat) => (
                    <div
                      key={stat.id}
                      className="flex flex-col gap-1 p-5"
                      style={{ background: '#0f0f0f' }}
                    >
                      <span
                        className="text-lg sm:text-xl lg:text-2xl font-black"
                        style={{ color: '#f5c518', fontFamily: 'var(--font-heading)' }}
                      >
                        {stat.value}
                      </span>
                      <span className="text-xs" style={{ color: 'rgba(255,255,255,0.68)' }}>
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {wavhub_records.why.body}
                </p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            CATALOGUE GENRES — TAG CLOUD
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-12">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#f5c518' }}
              >
                {wavhub_records.genres.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 max-w-2xl leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {wavhub_records.genres.heading}
              </h2>
              <p
                className="text-base leading-relaxed mt-4 max-w-2xl"
                style={{ color: 'rgba(255,255,255,0.75)' }}
              >
                {wavhub_records.genres.body}
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex flex-wrap gap-3">
                {wavhub_records.genres.items.map((genre) => (
                  <span
                    key={genre.id}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200"
                    style={{
                      background: 'rgba(245,197,24,0.06)',
                      color: 'rgba(255,255,255,0.90)',
                      border: '1px solid rgba(245,197,24,0.15)',
                    }}
                  >
                    <Music2 size={12} style={{ color: '#f5c518' }} />
                    {genre.label}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            SUBMIT — 3-STEP PROCESS
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-32"
          style={{ background: '#0f0f0f', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-14">
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#f5c518' }}
              >
                {wavhub_records.submit.eyebrow}
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {wavhub_records.submit.heading}
              </h2>
              <p
                className="text-base leading-relaxed mt-4 max-w-2xl"
                style={{ color: 'rgba(255,255,255,0.75)' }}
              >
                {wavhub_records.submit.body}
              </p>
            </FadeIn>

            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-px"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              {wavhub_records.submit.steps.map((step, idx) => (
                <FadeIn key={step.id} delay={idx * 0.08}>
                  <div className="flex flex-col gap-5 p-8 h-full" style={{ background: '#0f0f0f' }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                      style={{
                        background: 'rgba(245,197,24,0.1)',
                        color: '#f5c518',
                        fontFamily: 'var(--font-heading)',
                      }}
                    >
                      {step.number}
                    </div>
                    <h3
                      className="text-base font-bold text-white"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.heading}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.75)' }}>
                      {step.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Submit CTA inline */}
            <FadeIn delay={0.2} className="mt-10">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-opacity hover:opacity-90"
                style={{ background: '#f5c518', color: '#0a0a0a' }}
              >
                {wavhub_records.submit.steps[0] && 'Submit your demo'}
                <ArrowRight size={15} />
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            CTA BAND
        ══════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 lg:py-28"
          style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl flex flex-col gap-4">
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {wavhub_records.cta_band.heading}
                </h2>
                <p className="text-base" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  {wavhub_records.cta_band.body}
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#f5c518', color: '#0a0a0a' }}
                >
                  {wavhub_records.cta_band.cta_primary}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact-us"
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
                  {wavhub_records.cta_band.cta_secondary}
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>
  );
}
