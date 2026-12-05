import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { admin_reset_password } from 'virtual:content';
import { authClient } from '@/lib/auth/auth-client';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') ?? '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setError('Invalid or missing reset token. Please request a new password reset link.');
    }
  }, [token]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.resetPassword({
        newPassword: password,
        token,
      });
      if (result.error) {
        setError(result.error.message ?? 'Reset failed. The link may have expired.');
      } else {
        setSuccess(true);
        setTimeout(() => navigate('/admin/login'), 3000);
      }
    } catch {
      setError('Reset failed. Please try again or request a new link.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Reset Password — WAVHub Admin</title>
        <meta name="description" content="Set a new password for your WAVHub admin account." />
        <link rel="canonical" href="https://wavhub.global/admin/reset-password" />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Reset Password — WAVHub Admin" />
        <meta property="og:description" content="Set a new password for your WAVHub admin account." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://wavhub.global/admin/reset-password" />
        <meta property="og:image" content="https://wavhub.global/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Reset Password — WAVHub Admin" />
        <meta name="twitter:description" content="Set a new password for your WAVHub admin account." />
        <meta name="twitter:image" content="https://wavhub.global/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://wavhub.global/admin/reset-password#webpage',
          url: 'https://wavhub.global/admin/reset-password',
          name: 'Reset Password — WAVHub Admin',
          description: 'Set a new password for your WAVHub admin account.',
          isPartOf: { '@id': 'https://wavhub.global/#website' },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <h1 className="sr-only">Reset Password — WAVHub Admin</h1>
      <main className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <span className="text-4xl font-black text-[#f5c518] tracking-tight">WAV</span>
            <span className="text-4xl font-black text-white tracking-tight">Hub</span>
            <p className="text-[#888] text-xs tracking-[3px] uppercase mt-1">{admin_reset_password.portalLabel}</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-8">
            {success ? (
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#b6f518]/10 border border-[#b6f518]/30 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-6 h-6 text-[#b6f518]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-white text-xl font-bold mb-3">{admin_reset_password.successHeadline}</h2>
                <p className="text-[#888] text-sm leading-relaxed mb-2">
                  {admin_reset_password.successBody}
                </p>
                <p className="text-[#555] text-xs mb-6">Redirecting to sign in…</p>
                <Link
                  to="/admin/login"
                  className="text-[#f5c518] text-sm hover:underline"
                >
                  {admin_reset_password.signInLabel}
                </Link>
              </div>
            ) : (
              <>
                <h2 className="text-white text-xl font-bold mb-2">{admin_reset_password.headline}</h2>

                {error && (
                  <div className="bg-red-900/30 border border-red-700 text-red-300 text-sm rounded px-4 py-3 mb-5">
                    {error}
                    {!token && (
                      <div className="mt-2">
                        <Link to="/admin/forgot-password" className="text-red-300 underline">
                          Request a new reset link
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-[#888] text-xs uppercase tracking-widest mb-2">
                      {admin_reset_password.passwordLabel}
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={!token}
                      autoComplete="new-password"
                      minLength={8}
                      className="w-full bg-[#111] border border-[#333] text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-[#f5c518] transition-colors disabled:opacity-40"
                      placeholder="Min. 8 characters"
                    />
                  </div>
                  <div>
                    <label className="block text-[#888] text-xs uppercase tracking-widest mb-2">
                      {admin_reset_password.confirmLabel}
                    </label>
                    <input
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      required
                      disabled={!token}
                      autoComplete="new-password"
                      className="w-full bg-[#111] border border-[#333] text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-[#f5c518] transition-colors disabled:opacity-40"
                      placeholder="Re-enter password"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !token}
                    className="w-full bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-widest py-3 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? 'Updating…' : admin_reset_password.submitLabel}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link
                    to="/admin/login"
                    className="text-[#888] text-sm hover:text-[#f5c518] transition-colors"
                  >
                    {admin_reset_password.signInLabel}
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
