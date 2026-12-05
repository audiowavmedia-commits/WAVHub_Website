import { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { admin_forgot_password } from 'virtual:content';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/request-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, redirectTo: '/admin/reset-password' }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as { message?: string }).message ?? 'Something went wrong. Please try again.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Forgot Password — WAVHub Admin</title>
        <meta name="description" content="Reset your WAVHub admin password." />
        <link rel="canonical" href="https://wavhub.global/admin/forgot-password" />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Forgot Password — WAVHub Admin" />
        <meta property="og:description" content="Reset your WAVHub admin password." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://wavhub.global/admin/forgot-password" />
        <meta property="og:image" content="https://wavhub.global/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Forgot Password — WAVHub Admin" />
        <meta name="twitter:description" content="Reset your WAVHub admin password." />
        <meta name="twitter:image" content="https://wavhub.global/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://wavhub.global/admin/forgot-password#webpage',
          url: 'https://wavhub.global/admin/forgot-password',
          name: 'Forgot Password — WAVHub Admin',
          description: 'Reset your WAVHub admin password.',
          isPartOf: { '@id': 'https://wavhub.global/#website' },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <h1 className="sr-only">Forgot Password — WAVHub Admin</h1>
      <main className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <span className="text-4xl font-black text-[#f5c518] tracking-tight">WAV</span>
            <span className="text-4xl font-black text-white tracking-tight">Hub</span>
            <p className="text-[#888] text-xs tracking-[3px] uppercase mt-1">{admin_forgot_password.portalLabel}</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-8">
            {submitted ? (
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#f5c518]/10 border border-[#f5c518]/30 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-6 h-6 text-[#f5c518]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-white text-xl font-bold mb-3">{admin_forgot_password.successHeadline}</h2>
                <p className="text-[#888] text-sm leading-relaxed mb-6">
                  {admin_forgot_password.successBody}
                </p>
                <Link
                  to="/admin/login"
                  className="text-[#f5c518] text-sm hover:underline"
                >
                  {admin_forgot_password.backLabel}
                </Link>
              </div>
            ) : (
              <>
                <h2 className="text-white text-xl font-bold mb-2">{admin_forgot_password.headline}</h2>
                <p className="text-[#888] text-sm mb-6 leading-relaxed">
                  {admin_forgot_password.subheadline}
                </p>

                {error && (
                  <div className="bg-red-900/30 border border-red-700 text-red-300 text-sm rounded px-4 py-3 mb-5">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-[#888] text-xs uppercase tracking-widest mb-2">
                      {admin_forgot_password.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      className="w-full bg-[#111] border border-[#333] text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
                      placeholder="admin@wav.global"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-widest py-3 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? 'Sending…' : admin_forgot_password.submitLabel}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link
                    to="/admin/login"
                    className="text-[#888] text-sm hover:text-[#f5c518] transition-colors"
                  >
                    {admin_forgot_password.backLabel}
                  </Link>
                </div>
              </>
            )}
          </div>

          <p className="text-center text-[#444] text-xs mt-6">
            WAVHub Admin · Restricted Access
          </p>
        </div>
      </main>
    </>
  );
}
