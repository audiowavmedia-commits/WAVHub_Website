import { motion } from 'motion/react';

/**
 * BlogHero Component Props
 */
interface BlogHeroProps {
  /** Hero title */
  title?: string;
  /** Hero subtitle/description */
  subtitle?: string;
  /** Hero variant */
  variant?: 'default' | 'minimal' | 'centered';
  /** Background image URL (optional) */
  backgroundImage?: string;
}

/**
 * BlogHero Component — WAVHub cinematic dark style
 */
export default function BlogHero({
  title = 'WAVHub Insights',
  subtitle = 'Industry perspectives, platform updates, and programmatic audio intelligence from the WAVHub team',
  variant = 'default',
  backgroundImage,
}: BlogHeroProps) {
  // Minimal variant — kept for backward compat
  if (variant === 'minimal') {
    return (
      <div className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>
      </div>
    );
  }

  // Centered variant — kept for backward compat
  if (variant === 'centered') {
    return (
      <div className="relative overflow-hidden" style={{ background: '#111111' }}>
        {backgroundImage && (
          <div
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
        )}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(17,17,17,0.5) 0%, rgba(17,17,17,0.85) 100%)' }} />
        <div className="relative max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h1>
          {subtitle && <p className="text-xl text-white/60 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
      </div>
    );
  }

  // Default — full-bleed cinematic hero matching WAVHub design system
  const bgSrc = backgroundImage ?? '/airo-assets/images/pages/blogs-insights/hero-bg';

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#111111', minHeight: '520px' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={bgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          width={1440}
          height={520}
        />
      </div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.70) 55%, rgba(17,17,17,0.30) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(17,17,17,0.85) 0%, transparent 60%)',
        }}
      />

      {/* Radial accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 15% 50%, rgba(245,197,24,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end" style={{ minHeight: '520px', paddingBottom: '72px', paddingTop: '160px' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ color: '#f5c518' }}
          >
            WAVHub Blog
          </span>

          {/* Headline */}
          <h1
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black leading-[1.1] tracking-tight mb-5 text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              {subtitle}
            </p>
          )}

          {/* Decorative rule */}
          <div
            className="mt-8 w-16 h-0.5 rounded-full"
            style={{ background: '#f5c518' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
