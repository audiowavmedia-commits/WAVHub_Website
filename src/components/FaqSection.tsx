import { getPageSeo, type Faq } from '@/lib/page-seo';

interface FaqSectionProps {
  path: string;
  faqs?: Faq[];
  eyebrow?: string;
  heading?: string;
}

/**
 * Visible questions and answers. Reads the same FAQ data that SeoHead turns
 * into FAQPage structured data, so the markup always matches the page.
 * Styled like the FAQ block on the WAVDesk page.
 */
export default function FaqSection({ path, faqs, eyebrow = 'FAQ', heading = 'Frequently asked questions' }: FaqSectionProps) {
  const items = faqs ?? getPageSeo(path)?.faqs ?? [];
  if (items.length === 0) return null;

  return (
    <section
      className="py-20 lg:py-28"
      style={{ background: 'var(--surface-pit)', borderTop: '1px solid hsl(var(--divider-subtle))' }}
      aria-labelledby="faq-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'hsl(var(--primary))' }}>
            {eyebrow}
          </span>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mt-3 leading-tight"
            style={{ fontFamily: 'var(--font-heading)' }}>
            {heading}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((f, idx) => (
            <div key={f.q} className="rounded-xl p-6 h-full flex flex-col gap-3 glass-card">
              <span className="text-xs font-mono font-bold" style={{ color: 'hsl(var(--primary))' }} aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="text-base font-bold text-white leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
                {f.q}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--white-body))' }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
