import { Link } from '../router';
import { Helmet } from '@dr.pogodin/react-helmet';

/**
 * 404 Not Found page component
 *
 * Displays a user-friendly error page when a route is not found.
 * The layout (header/footer) is handled by RootLayout in App.tsx.
 */
export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — WAVHub</title>
        <meta name="description" content="The page you are looking for could not be found." />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://wavhub.global/404" />
      </Helmet>
      <main
        className="flex items-center justify-center"
        style={{ minHeight: '70vh', background: '#111111' }}
      >
        <div className="max-w-xl mx-auto px-6 text-center">
          {/* Gold accent line */}
          <div
            className="mx-auto mb-8 rounded-full"
            style={{ width: '48px', height: '3px', background: '#f5c518' }}
          />

          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: '#f5c518' }}
          >
            Error 404
          </p>

          <h1
            className="text-5xl font-bold mb-4"
            style={{ color: '#ffffff', fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
          >
            Page Not Found
          </h1>

          <p className="text-base mb-10" style={{ color: 'rgba(255,255,255,0.78)' }}>
            The page you're looking for doesn't exist or may have been moved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="px-7 py-3 rounded-full text-sm font-semibold transition-opacity duration-150 hover:opacity-85"
              style={{ background: '#f5c518', color: '#111111' }}
            >
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="px-7 py-3 rounded-full text-sm font-semibold transition-colors duration-150"
              style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.90)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.90)')}
            >
              Go Back
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
