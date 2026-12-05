import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { wavmerlaud } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/wavmerlaud`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${pageUrl}#webpage`,
  name: 'WAVMerlaud — WAVHub',
  description: 'WAVMerlaud by WAVHub. IP Public Address capability coming soon.',
  url: pageUrl,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
  dateModified: '2026-08-07',
};

export default function WAVMerlaudPage() {
  return (
    <>
      <Helmet>
        <title>WAVMerlaud — WAVHub</title>
        <meta
          name="description"
          content="WAVMerlaud by WAVHub. IP Public Address capability landing soon."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="WAVMerlaud — WAVHub" />
        <meta property="og:description" content="WAVMerlaud by WAVHub. IP Public Address capability landing soon." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAVMerlaud — WAVHub" />
        <meta name="twitter:description" content="WAVMerlaud by WAVHub. IP Public Address capability landing soon." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="WAVMerlaud, IP public address audio, WAVHub network, programmatic audio IP PA system" />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="min-h-screen bg-background flex flex-col">

        {/* ── Full-screen holding page ──────────────────────────────────────── */}
        <section className="flex-1 flex items-center justify-center relative overflow-hidden pt-24 pb-24">

          {/* Subtle radial glow */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,hsl(var(--primary)/0.07)_0%,transparent_70%)]" />

          {/* Animated ring */}
          <motion.div
            className="absolute rounded-full border border-primary/10"
            style={{ width: 520, height: 520 }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.15, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full border border-primary/10"
            style={{ width: 340, height: 340 }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />

          <div className="relative z-10 max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-8">

            {/* Visually hidden H1 for SEO */}
            <h1 className="sr-only">WAVMerlaud — Programmatic Audio Network IP Public Address</h1>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <img
                src="/airo-assets/images/pages/wavmerlaud/logo"
                alt="WAVMerlaud"
                className="h-auto w-auto max-h-56 max-w-xs sm:max-w-sm object-contain"
                loading="eager"
                fetchPriority="high"
              />
            </motion.div>

            {/* Coming soon pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              className="flex flex-col items-center gap-5"
            >
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-dashed border-primary/40 bg-primary/5">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold text-primary tracking-wide">
                  {wavmerlaud.hero.coming_soon_label}
                </span>
              </div>

              <p className="text-base leading-relaxed text-muted-foreground max-w-md">
                {wavmerlaud.hero.body}
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-primary text-primary-foreground transition-opacity duration-150 hover:opacity-90"
              >
                {wavmerlaud.hero.cta_primary}
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-muted text-muted-foreground border border-border transition-colors duration-150 hover:text-foreground"
              >
                {wavmerlaud.hero.cta_secondary}
              </Link>
            </motion.div>

          </div>
        </section>

      </main>
    </>
  );
}
