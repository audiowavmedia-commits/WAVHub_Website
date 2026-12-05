import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { admin_login } from 'virtual:content';
import { authClient } from '@/lib/auth/auth-client';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(result.error.message ?? 'Invalid credentials');
      } else {
        navigate('/admin');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Admin Login — WAVHub</title>
        <meta name="description" content="WAVHub admin login. Restricted access." />
        <link rel="canonical" href="https://wavhub.global/admin/login" />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Admin Login — WAVHub" />
        <meta property="og:description" content="WAVHub admin login. Restricted access." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://wavhub.global/admin/login" />
        <meta property="og:image" content="https://wavhub.global/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Admin Login — WAVHub" />
        <meta name="twitter:description" content="WAVHub admin login. Restricted access." />
        <meta name="twitter:image" content="https://wavhub.global/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://wavhub.global/admin/login#webpage',
          url: 'https://wavhub.global/admin/login',
          name: 'Admin Login — WAVHub',
          description: 'WAVHub admin login. Restricted access.',
          isPartOf: { '@id': 'https://wavhub.global/#website' },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <main className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
        <h1 className="sr-only">Admin Login — WAVHub</h1>
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <span className="text-4xl font-black text-[#f5c518] tracking-tight">WAV</span>
            <span className="text-4xl font-black text-white tracking-tight">Hub</span>
            <p className="text-[#888] text-xs tracking-[3px] uppercase mt-1">{admin_login.portalLabel}</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-8">
            <h2 className="text-white text-xl font-bold mb-6">{admin_login.headline}</h2>

            {error && (
              <div className="bg-red-900/30 border border-red-700 text-red-300 text-sm rounded px-4 py-3 mb-5">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-[#888] text-xs uppercase tracking-widest mb-2">
                  {admin_login.emailLabel}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full bg-[#111] border border-[#333] text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
                  placeholder="admin@wavhub.com"
                />
              </div>
              <div>
                <label className="block text-[#888] text-xs uppercase tracking-widest mb-2">
                  {admin_login.passwordLabel}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full bg-[#111] border border-[#333] text-white rounded px-4 py-3 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-widest py-3 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading ? 'Signing in…' : admin_login.submitLabel}
              </button>
              <div className="text-center">
                <Link
                  to="/admin/forgot-password"
                  className="text-[#888] text-xs hover:text-[#f5c518] transition-colors"
                >
                  {admin_login.forgotLabel}
                </Link>
              </div>
            </form>
          </div>

          <p className="text-center text-[#444] text-xs mt-6">
            WAVHub Admin · Restricted Access
          </p>
        </div>
      </main>
    </>
  );
}
