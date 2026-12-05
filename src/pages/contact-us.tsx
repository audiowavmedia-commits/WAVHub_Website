import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin, Clock } from 'lucide-react';
import { contact } from 'virtual:content';

const site = 'https://wavhub.global';
const pageUrl = `${site}/contact-us`;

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

// ─── Field wrapper ────────────────────────────────────────────────────────────
function Field({
  id,
  label,
  required = false,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: 'hsl(var(--text-label))' }}
      >
        {label}
        {required && <span style={{ color: 'hsl(var(--primary))' }}> *</span>}
      </label>
      {children}
    </div>
  );
}

const baseInputStyle = {
  background: 'var(--surface-raise)',
  border: '1px solid hsl(var(--form-input-border))',
};

const onFocusGold = (
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  e.currentTarget.style.borderColor = 'hsl(var(--gold-border-focus))';
};
const onBlurReset = (
  e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  e.currentTarget.style.borderColor = 'hsl(var(--form-input-border))';
};

const socialLinks = [
  {
    href: 'https://www.facebook.com/150185871789719',
    label: 'Facebook',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    href: 'https://www.instagram.com/wavhub.global/',
    label: 'Instagram',
    svg: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com/company/13203858/',
    label: 'LinkedIn',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: 'https://www.x.com/WAVCarlos?s=09',
    label: 'X (Twitter)',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

// ─── Success state ────────────────────────────────────────────────────────────
function SuccessState({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center py-16 text-center gap-5"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: 'hsl(var(--gold-glow-success))',
          boxShadow: '0 0 20px 0 hsl(var(--gold-glow-success-ring))',
        }}
      >
        <ArrowRight size={24} style={{ color: 'hsl(var(--primary))' }} />
      </div>
      <h3
        className="text-xl font-bold text-white"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        Message received
      </h3>
      <p className="text-sm max-w-xs" style={{ color: 'hsl(var(--text-success))' }}>
        {message}
      </p>
    </motion.div>
  );
}

export default function ContactUsPage() {
  // ── General form state ──────────────────────────────────────────────────────
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    designation: '',
    company: '',
    campaign: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const set =
    (field: keyof typeof formState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFormState((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.honeypot) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/contact/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [
              { body: formState.message || 'New contact form submission' },
            ],
            data: {
              __gd_contact_form_title: 'Contact — WAVHub',
              Designation: formState.designation,
              'Company / Agency / Brand': formState.company,
              Campaign: formState.campaign,
              Subject: formState.subject,
            },
          },
          user: { email: formState.email, name: formState.name },
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          res.status === 400 || res.status === 429
            ? ((data as { error?: string }).error ?? 'Something went wrong.')
            : 'Sorry, your message could not be sent right now. Please email us at inquire@wav.global.',
        );
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Brief form state ────────────────────────────────────────────────────────
  const [briefState, setBriefState] = useState({
    name: '',
    workEmail: '',
    agency: '',
    brand: '',
    budget: '',
    flightDates: '',
    environments: [] as string[],
    objective: '',
    honeypot: '',
  });
  const [briefSubmitted, setBriefSubmitted] = useState(false);
  const [briefSubmitting, setBriefSubmitting] = useState(false);
  const [briefError, setBriefError] = useState('');

  const setB =
    (field: keyof typeof briefState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setBriefState((prev) => ({ ...prev, [field]: e.target.value }));

  const toggleEnv = (label: string) => {
    setBriefState((prev) => ({
      ...prev,
      environments: prev.environments.includes(label)
        ? prev.environments.filter((x) => x !== label)
        : [...prev.environments, label],
    }));
  };

  const handleBriefSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (briefState.honeypot) return;
    setBriefSubmitting(true);
    setBriefError('');
    try {
      const body = [
        `Name: ${briefState.name}`,
        `Agency / Company: ${briefState.agency}`,
        `Brand / Product: ${briefState.brand}`,
        `Budget range: ${briefState.budget}`,
        `Flight dates: ${briefState.flightDates}`,
        `Environments: ${briefState.environments.join(', ') || 'None selected'}`,
        '',
        briefState.objective,
      ].join('\n');

      const res = await fetch('/api/contact/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body }],
            data: {
              __gd_contact_form_title: 'Brief Submission — WAVHub',
              'Budget range': briefState.budget,
              'Flight dates': briefState.flightDates,
              Environments: briefState.environments.join(', '),
            },
          },
          user: { email: briefState.workEmail, name: briefState.name },
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          res.status === 400 || res.status === 429
            ? ((data as { error?: string }).error ?? 'Something went wrong.')
            : 'Sorry, your message could not be sent right now. Please email us at inquire@wav.global.',
        );
      }
      setBriefSubmitted(true);
    } catch (err) {
      setBriefError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setBriefSubmitting(false);
    }
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${pageUrl}#webpage`,
    name: 'Contact WAVHub — Programmatic Audio Network',
    description:
      'Get in touch with WAVHub. Request a media kit, submit a campaign brief, or reach out for partnerships and general inquiries.',
    url: pageUrl,
    isPartOf: { '@id': `${site}/#website` },
    about: { '@id': `${site}/#organization` },
    dateModified: '2026-10-14',
  };

  return (
    <>
      <Helmet>
        <title>Contact WAVHub — Programmatic Audio Network</title>
        <meta
          name="description"
          content="Get in touch with WAVHub. Request a media kit, submit a campaign brief, or reach out for partnerships and general inquiries."
        />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="Contact WAVHub — Programmatic Audio Network" />
        <meta
          property="og:description"
          content="Submit a campaign brief or request a media kit from WAVHub. We respond within 48 hours."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact WAVHub — Programmatic Audio Network" />
        <meta
          name="twitter:description"
          content="Submit a campaign brief or request a media kit from WAVHub."
        />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main style={{ background: 'var(--surface-pit)' }}>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section
          className="relative pt-40 pb-20 overflow-hidden"
          style={{ background: 'var(--surface-base)' }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 0%, hsl(var(--gold-glow-hero)) 0%, transparent 70%)',
            }}
          />
          <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const }}
              className="max-w-3xl"
            >
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase mb-5"
                style={{ color: 'hsl(var(--primary))' }}
              >
                {contact.hero.eyebrow}
              </span>
              <h1
                className="text-4xl lg:text-6xl font-black leading-none tracking-tight mb-6 text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {contact.hero.headline}
              </h1>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: 'hsl(var(--text-hero))' }}
              >
                {contact.hero.subheadline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
             BRIEF FORM — full-width, two-column (screenshot layout)
            ══════════════════════════════════════════════════════════════ */}
        <section style={{ background: 'var(--surface-base)' }} className="pb-4">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              className="w-full mb-16"
              style={{ height: '1px', background: 'hsl(var(--divider-subtle))' }}
            />

            <FadeIn>
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: 'var(--surface-card)',
                  border: '1px solid hsl(var(--form-input-border-card))',
                  boxShadow: 'var(--shadow-xl), var(--inset-highlight)',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Left panel — copy + contact info */}
                  <div
                    className="lg:col-span-2 p-8 lg:p-10 flex flex-col gap-8"
                    style={{ borderRight: '1px solid hsl(var(--divider-subtle))' }}
                  >
                    <div>
                      <span
                        className="text-xs font-semibold uppercase tracking-widest"
                        style={{ color: 'hsl(var(--primary))' }}
                      >
                        {contact.brief.eyebrow}
                      </span>
                      <h2
                        className="text-2xl lg:text-3xl font-black text-white mt-3 leading-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {contact.brief.heading}
                      </h2>
                      <p
                        className="text-sm leading-relaxed mt-4"
                        style={{ color: 'hsl(var(--text-subheading))' }}
                      >
                        {contact.brief.body}
                      </p>
                    </div>

                    {/* Contact details inline */}
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: 'var(--icon-bg-gold)',
                            boxShadow: 'var(--icon-glow-gold)',
                          }}
                        >
                          <Mail size={14} style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <a
                          href={`mailto:${contact.contact_details.email}`}
                          className="text-sm transition-colors duration-150"
                          style={{ color: 'var(--text-soft)' }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = 'hsl(var(--primary))')
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color = 'var(--text-soft)')
                          }
                        >
                          {contact.contact_details.email}
                        </a>
                      </div>
                      <div className="flex items-start gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            background: 'var(--icon-bg-gold)',
                            boxShadow: 'var(--icon-glow-gold)',
                          }}
                        >
                          <MapPin size={14} style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <address
                          className="text-sm not-italic leading-relaxed"
                          style={{ color: 'var(--text-soft)' }}
                        >
                          118 Brgy. Ulat, Silang, Cavite 4118, Philippines, Silang, Cavite 4118, Philippines
                        </address>
                      </div>
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: 'var(--icon-bg-gold)',
                            boxShadow: 'var(--icon-glow-gold)',
                          }}
                        >
                          <Clock size={14} style={{ color: 'hsl(var(--primary))' }} />
                        </div>
                        <span className="text-sm" style={{ color: 'var(--text-soft)' }}>
                          Monday to Friday, 10:00 AM to 5:00 PM
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right panel — brief form */}
                  <div className="lg:col-span-3 p-8 lg:p-10">
                    {briefSubmitted ? (
                      <SuccessState message="Brief received. We'll reply with a media plan within 48 hours." />
                    ) : (
                      <form onSubmit={handleBriefSubmit} className="flex flex-col gap-5">
                        {/* Honeypot */}
                        <input
                          type="text"
                          name="website_brief"
                          value={briefState.honeypot}
                          onChange={setB('honeypot')}
                          style={{ display: 'none' }}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                        />

                        {/* Row 1: Full name + Work email */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <Field id="brief-name" label="Full name" required>
                            <input
                              id="brief-name"
                              type="text"
                              required
                              placeholder={contact.form.namePlaceholder}
                              value={briefState.name}
                              onChange={setB('name')}
                              className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                              style={baseInputStyle}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            />
                          </Field>
                          <Field id="brief-email" label="Work email" required>
                            <input
                              id="brief-email"
                              type="email"
                              required
                              placeholder={contact.brief.workEmailPlaceholder}
                              value={briefState.workEmail}
                              onChange={setB('workEmail')}
                              className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                              style={baseInputStyle}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            />
                          </Field>
                        </div>

                        {/* Row 2: Agency or company + Brand or product */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <Field id="brief-agency" label="Agency or company" required>
                            <input
                              id="brief-agency"
                              type="text"
                              required
                              placeholder={contact.brief.agencyPlaceholder}
                              value={briefState.agency}
                              onChange={setB('agency')}
                              className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                              style={baseInputStyle}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            />
                          </Field>
                          <Field id="brief-brand" label="Brand or product">
                            <input
                              id="brief-brand"
                              type="text"
                              placeholder={contact.brief.brandPlaceholder}
                              value={briefState.brand}
                              onChange={setB('brand')}
                              className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                              style={baseInputStyle}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            />
                          </Field>
                        </div>

                        {/* Row 3: Budget range + Flight dates */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <Field id="brief-budget" label="Budget range">
                            <select
                              id="brief-budget"
                              value={briefState.budget}
                              onChange={setB('budget')}
                              className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-all duration-150 appearance-none"
                              style={{
                                ...baseInputStyle,
                                color: briefState.budget
                                  ? 'hsl(var(--foreground))'
                                  : 'hsl(var(--text-placeholder))',
                              }}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            >
                              <option
                                value=""
                                style={{
                                  color: 'hsl(var(--text-placeholder))',
                                  background: 'var(--select-bg)',
                                }}
                              >
                                Select a range
                              </option>
                              {contact.brief.budgetOptions.map((opt) => (
                                <option
                                  key={opt}
                                  value={opt}
                                  style={{
                                    background: 'var(--select-bg)',
                                    color: 'hsl(var(--foreground))',
                                  }}
                                >
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </Field>
                          <Field id="brief-flight" label="Flight dates">
                            <input
                              id="brief-flight"
                              type="text"
                              placeholder={contact.brief.flightDatesPlaceholder}
                              value={briefState.flightDates}
                              onChange={setB('flightDates')}
                              className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                              style={baseInputStyle}
                              onFocus={onFocusGold}
                              onBlur={onBlurReset}
                            />
                          </Field>
                        </div>

                        {/* Environments */}
                        <div className="flex flex-col gap-2">
                          <span
                            className="text-xs font-semibold uppercase tracking-wider"
                            style={{ color: 'hsl(var(--text-label))' }}
                          >
                            Environments
                          </span>
                          <div className="flex flex-wrap gap-2.5">
                            {contact.brief.environments.map((env) => {
                              const active = briefState.environments.includes(env.label);
                              return (
                                <button
                                  key={env.id}
                                  type="button"
                                  onClick={() => toggleEnv(env.label)}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-150"
                                  style={{
                                    background: active
                                      ? 'hsl(var(--primary) / 0.12)'
                                      : 'var(--surface-raise)',
                                    border: active
                                      ? '1px solid hsl(var(--primary))'
                                      : '1px solid hsl(var(--form-input-border))',
                                    color: active
                                      ? 'hsl(var(--primary))'
                                      : 'hsl(var(--text-placeholder))',
                                  }}
                                >
                                  {/* Checkbox indicator */}
                                  <span
                                    className="w-4 h-4 rounded flex items-center justify-center shrink-0"
                                    style={{
                                      background: active
                                        ? 'hsl(var(--primary))'
                                        : 'transparent',
                                      border: active
                                        ? '1px solid hsl(var(--primary))'
                                        : '1px solid hsl(var(--form-input-border))',
                                    }}
                                  >
                                    {active && (
                                      <svg
                                        width="10"
                                        height="10"
                                        viewBox="0 0 10 10"
                                        fill="none"
                                      >
                                        <path
                                          d="M2 5l2.5 2.5L8 3"
                                          stroke="hsl(var(--btn-text))"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    )}
                                  </span>
                                  {env.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Objective and audience */}
                        <Field id="brief-objective" label="Objective and audience">
                          <textarea
                            id="brief-objective"
                            rows={4}
                            placeholder={contact.brief.objectivePlaceholder}
                            value={briefState.objective}
                            onChange={setB('objective')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150 resize-none"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>

                        {/* Submit */}
                        <div className="pt-2">
                          {briefError && (
                            <p
                              className="text-sm mb-4 px-4 py-3 rounded-lg"
                              style={{
                                color: 'hsl(var(--error-text))',
                                background: 'hsl(var(--error-bg))',
                                border: '1px solid hsl(var(--error-border))',
                              }}
                            >
                              {briefError}
                            </p>
                          )}
                          <button
                            type="submit"
                            disabled={briefSubmitting}
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all duration-150"
                            style={{
                              background: briefSubmitting
                                ? 'hsl(var(--primary) / 0.6)'
                                : 'hsl(var(--primary))',
                              color: 'hsl(var(--btn-text))',
                              cursor: briefSubmitting ? 'not-allowed' : 'pointer',
                              boxShadow: briefSubmitting
                                ? 'none'
                                : '0 4px 20px 0 hsl(var(--gold-glow-btn))',
                            }}
                            onMouseEnter={(e) => {
                              if (!briefSubmitting) {
                                e.currentTarget.style.opacity = '0.88';
                                e.currentTarget.style.boxShadow =
                                  '0 6px 28px 0 hsl(var(--gold-glow-btn-hover))';
                              }
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.opacity = '1';
                              e.currentTarget.style.boxShadow = briefSubmitting
                                ? 'none'
                                : '0 4px 20px 0 hsl(var(--gold-glow-btn))';
                            }}
                          >
                            {briefSubmitting ? 'Sending…' : <span>{contact.brief.submitLabel}</span>}
                            {!briefSubmitting && <ArrowRight size={15} />}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
             GENERAL FORM + SIDEBAR
            ══════════════════════════════════════════════════════════════ */}
        <section style={{ background: 'var(--surface-base)' }} className="py-20 pb-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div
              className="w-full mb-16"
              style={{ height: '1px', background: 'hsl(var(--divider-subtle))' }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
              {/* ── General contact form ──────────────────────────────── */}
              <FadeIn className="lg:col-span-3">
                <div
                  className="rounded-2xl p-8 lg:p-10"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid hsl(var(--form-input-border-card))',
                    boxShadow: 'var(--shadow-xl), var(--inset-highlight)',
                  }}
                >
                  <h2
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {contact.form.heading}
                  </h2>
                  <p
                    className="text-sm mb-8"
                    style={{ color: 'hsl(var(--text-subheading))' }}
                  >
                    {contact.form.subheading}
                  </p>

                  {submitted ? (
                    <SuccessState message="Thanks for reaching out. A member of our team will be in touch within one business day." />
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      {/* Honeypot */}
                      <input
                        type="text"
                        name="website"
                        value={formState.honeypot}
                        onChange={set('honeypot')}
                        style={{ display: 'none' }}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />

                      {/* Row 1: Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field id="contact-name" label="Full name" required>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            placeholder={contact.form.namePlaceholder}
                            value={formState.name}
                            onChange={set('name')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>
                        <Field id="contact-email" label="Email address" required>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            placeholder={contact.form.emailPlaceholder}
                            value={formState.email}
                            onChange={set('email')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>
                      </div>

                      {/* Row 2: Designation + Company */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field id="contact-designation" label="Designation">
                          <input
                            id="contact-designation"
                            type="text"
                            placeholder={contact.form.designationPlaceholder}
                            value={formState.designation}
                            onChange={set('designation')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>
                        <Field id="contact-company" label="Company / Agency / Brand" required>
                          <input
                            id="contact-company"
                            type="text"
                            required
                            placeholder={contact.form.companyPlaceholder}
                            value={formState.company}
                            onChange={set('company')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>
                      </div>

                      {/* Row 3: Campaign + Subject */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field id="contact-campaign" label="Campaign">
                          <input
                            id="contact-campaign"
                            type="text"
                            placeholder={contact.form.campaignPlaceholder}
                            value={formState.campaign}
                            onChange={set('campaign')}
                            className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150"
                            style={baseInputStyle}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          />
                        </Field>
                        <Field id="contact-subject" label="Subject" required>
                          <select
                            id="contact-subject"
                            required
                            value={formState.subject}
                            onChange={set('subject')}
                            className="w-full rounded-lg px-4 py-3 text-sm outline-none transition-all duration-150 appearance-none"
                            style={{
                              ...baseInputStyle,
                              color: formState.subject
                                ? 'hsl(var(--foreground))'
                                : 'hsl(var(--text-placeholder))',
                            }}
                            onFocus={onFocusGold}
                            onBlur={onBlurReset}
                          >
                            <option
                              value=""
                              disabled
                              style={{
                                color: 'hsl(var(--text-placeholder))',
                                background: 'var(--select-bg)',
                              }}
                            >
                              Select a topic…
                            </option>
                            {contact.form.subjectOptions.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                style={{
                                  background: 'var(--select-bg)',
                                  color: 'hsl(var(--foreground))',
                                }}
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      {/* Message */}
                      <Field id="contact-message" label="Message" required>
                        <textarea
                          id="contact-message"
                          required
                          rows={5}
                          placeholder={contact.form.messagePlaceholder}
                          value={formState.message}
                          onChange={set('message')}
                          className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none transition-all duration-150 resize-none"
                          style={baseInputStyle}
                          onFocus={onFocusGold}
                          onBlur={onBlurReset}
                        />
                      </Field>

                      {/* Submit */}
                      <div className="pt-2">
                        {submitError && (
                          <p
                            className="text-sm mb-4 px-4 py-3 rounded-lg"
                            style={{
                              color: 'hsl(var(--error-text))',
                              background: 'hsl(var(--error-bg))',
                              border: '1px solid hsl(var(--error-border))',
                            }}
                          >
                            {submitError}
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold transition-all duration-150"
                          style={{
                            background: submitting
                              ? 'hsl(var(--primary) / 0.6)'
                              : 'hsl(var(--primary))',
                            color: 'hsl(var(--btn-text))',
                            cursor: submitting ? 'not-allowed' : 'pointer',
                            boxShadow: submitting
                              ? 'none'
                              : '0 4px 20px 0 hsl(var(--gold-glow-btn))',
                          }}
                          onMouseEnter={(e) => {
                            if (!submitting) {
                              e.currentTarget.style.opacity = '0.88';
                              e.currentTarget.style.boxShadow =
                                '0 6px 28px 0 hsl(var(--gold-glow-btn-hover))';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.opacity = '1';
                            e.currentTarget.style.boxShadow = submitting
                              ? 'none'
                              : '0 4px 20px 0 hsl(var(--gold-glow-btn))';
                          }}
                        >
                          {submitting ? 'Sending…' : <span>{contact.form.submitLabel}</span>}
                          {!submitting && <ArrowRight size={15} />}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </FadeIn>

              {/* ── Sidebar ──────────────────────────────────────────── */}
              <div className="lg:col-span-2 flex flex-col gap-10">
                {/* Contact details */}
                <FadeIn delay={0.1}>
                  <h2
                    className="text-lg font-bold text-white mb-6"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {contact.contact_details.heading}
                  </h2>
                  <div
                    className="flex items-start gap-4 p-5 rounded-xl"
                    style={{
                      background: 'var(--surface-card)',
                      border: '1px solid var(--card-border)',
                      boxShadow: 'var(--shadow-md), var(--inset-highlight)',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--surface-float)';
                      e.currentTarget.style.borderColor = 'hsl(var(--gold-border-accent))';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--surface-card)';
                      e.currentTarget.style.borderColor = 'var(--card-border)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: 'var(--icon-bg-gold)',
                        boxShadow: 'var(--icon-glow-gold)',
                      }}
                    >
                      <Mail size={16} style={{ color: 'hsl(var(--primary))' }} />
                    </div>
                    <div>
                      <p
                        className="text-xs font-semibold uppercase tracking-wider mb-1"
                        style={{ color: 'var(--text-dim)' }}
                      >
                        {contact.contact_details.email_label}
                      </p>
                      <a
                        href={`mailto:${contact.contact_details.email}`}
                        className="text-sm font-medium transition-colors duration-150"
                        style={{ color: 'var(--text-soft)' }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = 'hsl(var(--primary))')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = 'var(--text-soft)')
                        }
                      >
                        {contact.contact_details.email}
                      </a>
                    </div>
                  </div>
                </FadeIn>

                {/* Address + Hours */}
                <FadeIn delay={0.14}>
                  <div className="flex flex-col gap-4">
                    <div
                      className="flex items-start gap-4 p-5 rounded-xl"
                      style={{
                        background: 'var(--surface-card)',
                        border: '1px solid var(--card-border)',
                        boxShadow: 'var(--shadow-md), var(--inset-highlight)',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          background: 'var(--icon-bg-gold)',
                          boxShadow: 'var(--icon-glow-gold)',
                        }}
                      >
                        <MapPin size={16} style={{ color: 'hsl(var(--primary))' }} />
                      </div>
                      <div>
                        <p
                          className="text-xs font-semibold uppercase tracking-wider mb-1"
                          style={{ color: 'var(--text-dim)' }}
                        >
                          Office
                        </p>
                        <address
                          className="text-sm not-italic leading-relaxed"
                          style={{ color: 'var(--text-soft)' }}
                        >
                          118 Brgy. Ulat, Silang, Cavite 4118, Philippines
                          <br />
                          Silang, Cavite 4118
                          <br />
                          Philippines
                        </address>
                        <p className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>
                          Serving the Philippines
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-start gap-4 p-5 rounded-xl"
                      style={{
                        background: 'var(--surface-card)',
                        border: '1px solid var(--card-border)',
                        boxShadow: 'var(--shadow-md), var(--inset-highlight)',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          background: 'var(--icon-bg-gold)',
                          boxShadow: 'var(--icon-glow-gold)',
                        }}
                      >
                        <Clock size={16} style={{ color: 'hsl(var(--primary))' }} />
                      </div>
                      <div>
                        <p
                          className="text-xs font-semibold uppercase tracking-wider mb-2"
                          style={{ color: 'var(--text-dim)' }}
                        >
                          Business Hours
                        </p>
                        <div
                          className="text-sm leading-relaxed"
                          style={{ color: 'var(--text-soft)' }}
                        >
                          <p>Mon: 10:00 AM – 12:00 AM</p>
                          <p>Tue – Fri: 10:00 AM – 5:00 PM</p>
                          <p className="mt-2 text-xs" style={{ color: 'var(--text-faint)' }}>
                            Brief responses within 48 hours
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                {/* Social */}
                <FadeIn delay={0.18}>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-4"
                    style={{ color: 'var(--text-dim)' }}
                  >
                    {contact.contact_details.social_heading}
                  </p>
                  <div className="flex items-center gap-3">
                    {socialLinks.map(({ href, label, svg }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-150"
                        style={{
                          background: 'var(--surface-card)',
                          border: '1px solid var(--card-border)',
                          boxShadow: 'var(--shadow-sm)',
                          color: 'var(--text-soft)',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.color =
                            'hsl(var(--primary))';
                          (e.currentTarget as HTMLElement).style.borderColor =
                            'hsl(var(--gold-border-hover))';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.color = 'var(--text-soft)';
                          (e.currentTarget as HTMLElement).style.borderColor =
                            'var(--card-border)';
                        }}
                      >
                        {svg}
                      </a>
                    ))}
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
