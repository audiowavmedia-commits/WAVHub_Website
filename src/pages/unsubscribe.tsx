import { Helmet } from '@dr.pogodin/react-helmet';
import { useSearchParams, Link } from 'react-router';
import { useState, useEffect } from 'react';
import { unsubscribe as unsubContent } from 'virtual:content';
import { motion } from 'motion/react';
import { CheckCircle, AlertCircle, Mail } from 'lucide-react';

type Status = 'loading' | 'success' | 'already' | 'error' | 'missing';

const site = 'https://wavhub.global';
const pageUrl = `${site}/unsubscribe`;

export default function UnsubscribePage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<Status>(token ? 'loading' : 'missing');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!token) { setStatus('missing'); return; }
    fetch(`/api/subscribers/unsubscribe?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        const data = await res.json() as { success?: boolean; alreadyUnsubscribed?: boolean; email?: string; error?: string };
        if (res.ok && data.success) {
          setEmail(data.email ?? '');
          setStatus(data.alreadyUnsubscribed ? 'already' : 'success');
        } else {
          setStatus('error');
        }
      })
      .catch(() => setStatus('error'));
  }, [token]);

  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
      <Helmet>
        <title>Unsubscribe — WAVHub Insights</title>
        <meta name="description" content="Unsubscribe from WAVHub Insights email updates." />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Unsubscribe — WAVHub Insights" />
        <meta property="og:description" content="Unsubscribe from WAVHub Insights email updates." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Unsubscribe — WAVHub Insights" />
        <meta name="twitter:description" content="Unsubscribe from WAVHub Insights email updates." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: 'Unsubscribe — WAVHub Insights',
          description: 'Unsubscribe from WAVHub Insights email updates.',
          isPartOf: { '@id': `${site}/#website` },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <h1 className="sr-only">Unsubscribe from WAVHub Insights</h1>
      <div className="max-w-lg mx-auto px-6 py-24 md:py-36 flex flex-col items-center text-center">

        {status === 'loading' && (
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#f5c518', borderTopColor: 'transparent' }} />
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.68)' }}>{unsubContent.states.loading}</p>
          </div>
        )}

        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
              <CheckCircle size={32} style={{ color: '#b6f518' }} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest uppercase block mb-3" style={{ color: '#b6f518' }}>{unsubContent.states.success_headline}</span>
              <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {unsubContent.states.success_headline}
              </h2>
              {email && (
                <p className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.68)' }}>
                  <span className="font-medium" style={{ color: 'rgba(255,255,255,0.85)' }}>{email}</span>{' '}{unsubContent.states.success_body}
                </p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Link
                to="/blog"
                className="px-6 py-3 text-xs font-bold tracking-widest uppercase transition-colors"
                style={{ background: '#f5c518', color: '#111' }}
              >
                Browse Insights
              </Link>
              <Link
                to="/"
                className="px-6 py-3 text-xs font-bold tracking-widest uppercase transition-colors"
                style={{ border: '1px solid #2a2a2a', color: 'rgba(255,255,255,0.78)' }}
              >
                {unsubContent.cta.backLabel}
              </Link>
            </div>
          </motion.div>
        )}

        {status === 'already' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
              <Mail size={28} style={{ color: 'rgba(255,255,255,0.65)' }} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest uppercase block mb-3" style={{ color: 'rgba(255,255,255,0.65)' }}>{unsubContent.states.already_headline}</span>
              <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {unsubContent.states.already_headline}
              </h2>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {unsubContent.states.already_body}
              </p>
            </div>
            <Link
              to="/"
              className="px-6 py-3 text-xs font-bold tracking-widest uppercase"
              style={{ border: '1px solid #2a2a2a', color: 'rgba(255,255,255,0.78)' }}
            >
              {unsubContent.cta.backLabel}
            </Link>
          </motion.div>
        )}

        {(status === 'error' || status === 'missing') && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
              <AlertCircle size={28} style={{ color: '#f5c518' }} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest uppercase block mb-3" style={{ color: '#f5c518' }}>{unsubContent.states.missing_headline}</span>
              <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {unsubContent.states.missing_headline}
              </h2>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {unsubContent.states.missing_body}{' '}
                <a href="mailto:hello@wav.global" className="underline" style={{ color: 'rgba(255,255,255,0.78)' }}>hello@wav.global</a>.
              </p>
            </div>
            <Link
              to="/"
              className="px-6 py-3 text-xs font-bold tracking-widest uppercase"
              style={{ border: '1px solid #2a2a2a', color: 'rgba(255,255,255,0.78)' }}
            >
              {unsubContent.cta.backLabel}
            </Link>
          </motion.div>
        )}

      </div>
    </div>
  );
}
