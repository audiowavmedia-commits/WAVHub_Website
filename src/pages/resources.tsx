import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, FileText, BarChart2, Download, BookOpen, CheckSquare, DollarSign } from 'lucide-react';
import { resources } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/resources`;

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

const RESOURCE_ICONS: Record<string, React.ElementType> = {
  Guide: BookOpen,
  'Format guide': FileText,
  'Planning tool': BarChart2,
  'Rate card': DollarSign,
  Deck: Download,
  Checklist: CheckSquare,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${pageUrl}#webpage`,
  name: 'Resources & Case Studies — WAVHub Programmatic Audio',
  description: 'Case studies, format guides, and planning tools for media agencies and trading desks working programmatic audio into the plan.',
  url: pageUrl,
  isPartOf: { '@id': `${site}/#website` },
  about: { '@id': `${site}/#organization` },
  dateModified: '2026-08-06',
};

export default function ResourcesPage() {
  return (
    <>
      <Helmet>
        <title>Resources & Case Studies — WAVHub | Programmatic Audio Network</title>
        <meta
          name="description"
          content="Case studies, format guides, rate cards, and planning tools for media agencies and trading desks working programmatic audio into the plan."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Resources & Case Studies — WAVHub Programmatic Audio" />
        <meta
          property="og:description"
          content="Agency-ready case studies, format specs, rate cards, and planning tools from WAVHub's programmatic audio network."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Resources & Case Studies — WAVHub Programmatic Audio" />
        <meta name="twitter:description" content="Agency-ready case studies, format specs, and planning tools from WAVHub." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="programmatic audio resources, audio advertising case studies Philippines, media agency audio planning tools, WAVHub rate card, audio format guide" />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="bg-background">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative pt-40 pb-24 overflow-hidden bg-card">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,hsl(var(--primary)/0.07)_0%,transparent_65%)]" />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const }}
              className="max-w-3xl"
            >
              <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-5 text-primary">
                {resources.hero.eyebrow}
              </span>
              <h1
                className="text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight mb-6 text-foreground"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {resources.hero.headline}
              </h1>
              <p className="text-lg leading-relaxed max-w-2xl text-muted-foreground">
                {resources.hero.subheadline}
              </p>
            </motion.div>

            {/* Stat strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' as const }}
              className="mt-14 flex flex-wrap gap-10"
            >
              {[
                { value: '48h', label: 'brief turnaround' },
                { value: '6', label: 'planning resources' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span
                    className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-primary"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Case studies — coming soon ───────────────────────────────────── */}
        <section className="py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="w-full mb-16 border-t border-border" />
            <FadeIn>
              <div className="flex flex-col items-start gap-4">
                <span className="inline-block text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                  Case studies
                </span>
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-foreground"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Campaigns that moved the needle
                </h2>
                <div className="mt-4 rounded-xl px-8 py-12 w-full flex flex-col items-center text-center gap-4 border border-dashed border-border bg-background">
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Coming soon
                  </span>
                  <p className="text-base text-muted-foreground max-w-md">
                    Case studies are in production. Check back shortly — or submit a brief and we'll share relevant campaign results directly.
                  </p>
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-full text-sm font-bold bg-primary text-primary-foreground transition-opacity duration-150 hover:opacity-90"
                  >
                    Submit a brief
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Resources grid ───────────────────────────────────────────────── */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <FadeIn className="mb-12">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-muted-foreground">
                Planning resources
              </span>
              <h2
                className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-foreground mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Everything you need to put audio on the plan
              </h2>
              <p className="text-base max-w-xl text-muted-foreground">
                Request any of the resources below and we'll send them directly to your inbox — no gated form, no sales call required.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resources.resources.map((res, i) => {
                const Icon = RESOURCE_ICONS[res.type] ?? FileText;
                return (
                  <FadeIn key={res.id} delay={i * 0.05}>
                    <div
                      className="group rounded-xl p-6 flex flex-col gap-4 h-full border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl"
                      style={{ boxShadow: 'var(--shadow-md), var(--inset-highlight)' }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
                          <Icon size={18} className="text-primary" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                          {res.type}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 flex-1">
                        <h3
                          className="text-base font-bold text-foreground leading-snug"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {res.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {res.description}
                        </p>
                      </div>

                      <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all duration-150 mt-auto pt-2 hover:gap-2"
                      >
                        {res.cta}
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA band ─────────────────────────────────────────────────────── */}
        <section className="py-24 relative overflow-hidden bg-card">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,hsl(var(--primary)/0.06)_0%,transparent_70%)]" />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
            <FadeIn>
              <div
                className="rounded-2xl p-10 lg:p-16 text-center border border-border bg-background"
                style={{ boxShadow: 'var(--shadow-xl), var(--inset-highlight)' }}
              >
                <h2
                  className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-foreground mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {resources.cta.headline}
                </h2>
                <p className="text-base mb-10 max-w-lg mx-auto text-muted-foreground">
                  {resources.cta.subheadline}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold bg-primary text-primary-foreground transition-opacity duration-150 hover:opacity-90"
                    style={{ boxShadow: '0 4px 20px 0 hsl(var(--primary)/0.4)' }}
                  >
                    {resources.cta.primary_label}
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/advertisers"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-muted text-muted-foreground border border-border transition-all duration-150 hover:border-border/60 hover:text-foreground"
                  >
                    {resources.cta.secondary_label}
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
