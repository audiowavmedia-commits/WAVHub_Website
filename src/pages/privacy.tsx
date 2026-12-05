import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { privacy } from 'virtual:content';


const site = 'https://wavhub.global';
const pageUrl = `${site}/privacy`;
const lastUpdated = 'July 27, 2026';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | WAVHub</title>
        <meta name="description" content="WAVHub's Privacy Policy — how we collect, use, and protect your personal information." />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Privacy Policy | WAVHub" />
        <meta property="og:description" content="WAVHub's Privacy Policy — how we collect, use, and protect your personal information." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy Policy | WAVHub" />
        <meta name="twitter:description" content="WAVHub's Privacy Policy — how we collect, use, and protect your personal information." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: 'Privacy Policy | WAVHub',
          description: "WAVHub's Privacy Policy — how we collect, use, and protect your personal information.",
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main style={{ background: '#111111', minHeight: '100vh' }}>

        {/* Hero */}
        <div
          className="relative py-20 px-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="max-w-3xl mx-auto">
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: '#f5c518' }}
            >
              {privacy.hero.eyebrow}
            </span>
            <h1
              className="text-4xl md:text-5xl font-black text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {privacy.hero.headline}
            </h1>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.68)' }}>
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-16 space-y-10">
          {[
            {
              title: '1. Introduction',
              body: `WAVHub ("we", "our", or "us") operates the WAVHub platform, including WAVNetwork AOS™, WAVCom, and WAVTPAS. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our site.`,
            },
            {
              title: '2. Information We Collect',
              body: `We may collect personal information you voluntarily provide when you contact us, request a demo, or submit an inquiry — including your name, email address, company name, and phone number. We also automatically collect certain technical data such as IP addresses, browser type, pages visited, and time spent on pages through standard server logs and analytics tools.`,
            },
            {
              title: '3. How We Use Your Information',
              body: `We use the information we collect to: respond to your inquiries and provide requested services; send administrative communications about our platform; improve our website and services; comply with legal obligations; and protect against fraudulent or unlawful activity. We do not sell your personal information to third parties.`,
            },
            {
              title: '4. Cookies and Tracking Technologies',
              body: `We use cookies and similar tracking technologies to enhance your experience on our site. You may control cookie settings through your browser preferences. Disabling cookies may affect certain features of our website. We obtain your consent before loading any non-essential analytics or tracking scripts.`,
            },
            {
              title: '5. Data Sharing and Disclosure',
              body: `We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements. We may also disclose information when required by law, to enforce our policies, or to protect the rights, property, or safety of WAVHub, our users, or others.`,
            },
            {
              title: '6. Data Retention',
              body: `We retain personal information for as long as necessary to fulfil the purposes outlined in this policy, unless a longer retention period is required or permitted by law. When information is no longer needed, we securely delete or anonymise it.`,
            },
            {
              title: '7. Your Rights',
              body: `Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information; object to or restrict certain processing; and withdraw consent where processing is based on consent. To exercise these rights, please contact us at info@wavhub.global.`,
            },
            {
              title: '8. Security',
              body: `We implement reasonable administrative, technical, and physical safeguards to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`,
            },
            {
              title: '9. Third-Party Links',
              body: `Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites and encourage you to review their privacy policies independently.`,
            },
            {
              title: '10. Changes to This Policy',
              body: `We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last updated" date at the top of this page. Your continued use of our services after any changes constitutes your acceptance of the revised policy.`,
            },
            {
              title: '11. Contact Us',
              body: `If you have questions or concerns about this Privacy Policy, please contact us at: info@wavhub.global or inquire@wav.global.`,
            },
          ].map(({ title, body }) => (
            <section key={title}>
              <h2
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {title}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                {body}
              </p>
            </section>
          ))}

          {/* Back link */}
          <div className="pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ color: '#f5c518' }}
            >
              ← {privacy.footer.backLabel}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
