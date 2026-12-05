import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { terms } from 'virtual:content';


const site = 'https://wavhub.global';
const pageUrl = `${site}/terms`;
const lastUpdated = 'July 27, 2026';

export default function TermsOfUsePage() {
  return (
    <>
      <Helmet>
        <title>Terms of Use | WAVHub</title>
        <meta name="description" content="WAVHub's Terms of Use — the rules and conditions governing your use of our platform and services." />
        <link rel="canonical" href={pageUrl} />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Terms of Use | WAVHub" />
        <meta property="og:description" content="WAVHub's Terms of Use — the rules and conditions governing your use of our platform and services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Terms of Use | WAVHub" />
        <meta name="twitter:description" content="WAVHub's Terms of Use — the rules and conditions governing your use of our platform and services." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: 'Terms of Use | WAVHub',
          description: "WAVHub's Terms of Use — the rules and conditions governing your use of our platform and services.",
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
              {terms.hero.eyebrow}
            </span>
            <h1
              className="text-4xl md:text-5xl font-black text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {terms.hero.headline}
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
              title: '1. Acceptance of Terms',
              body: `By accessing or using the WAVHub website and platform (collectively, the "Service"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the Service. WAVHub reserves the right to update these terms at any time, and your continued use of the Service constitutes acceptance of any changes.`,
            },
            {
              title: '2. Description of Service',
              body: `WAVHub provides a programmatic audio advertising platform for transit and in-location environments, including WAVNetwork AOS™, WAVCom, and WAVTPAS. The Service is intended for business users including advertisers, brands, transit operators, and media partners. Access to certain features may require registration or a commercial agreement with WAVHub.`,
            },
            {
              title: '3. Permitted Use',
              body: `You may use the Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service in any way that violates applicable local, national, or international law or regulation; to transmit unsolicited or unauthorised advertising material; to impersonate any person or entity; or to engage in any conduct that restricts or inhibits anyone's use or enjoyment of the Service.`,
            },
            {
              title: '4. Intellectual Property',
              body: `All content on the WAVHub website and platform — including text, graphics, logos, audio clips, and software — is the property of WAVHub or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our prior written consent.`,
            },
            {
              title: '5. User-Submitted Content',
              body: `If you submit content to WAVHub (such as campaign materials or creative assets), you grant WAVHub a non-exclusive, royalty-free licence to use, reproduce, and display that content solely for the purpose of providing the Service. You represent that you have all necessary rights to grant this licence and that your content does not infringe any third-party rights.`,
            },
            {
              title: '6. Disclaimers',
              body: `The Service is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. WAVHub does not warrant that the Service will be uninterrupted, error-free, or free of viruses or other harmful components.`,
            },
            {
              title: '7. Limitation of Liability',
              body: `To the fullest extent permitted by law, WAVHub and its officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Service, even if advised of the possibility of such damages. Our total liability to you for any claim arising from these Terms shall not exceed the amount you paid to WAVHub in the twelve months preceding the claim.`,
            },
            {
              title: '8. Third-Party Links and Services',
              body: `The Service may contain links to third-party websites or integrate with third-party services. WAVHub is not responsible for the content, privacy practices, or availability of those third-party resources. Links do not constitute endorsement by WAVHub.`,
            },
            {
              title: '9. Termination',
              body: `WAVHub reserves the right to suspend or terminate your access to the Service at any time, with or without notice, for conduct that we believe violates these Terms or is harmful to other users, WAVHub, or third parties, or for any other reason at our sole discretion.`,
            },
            {
              title: '10. Governing Law',
              body: `These Terms shall be governed by and construed in accordance with the laws of the Republic of the Philippines, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Metro Manila, Philippines.`,
            },
            {
              title: '11. Contact Us',
              body: `If you have questions about these Terms of Use, please contact us at: info@wavhub.global or inquire@wav.global.`,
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
              ← {terms.footer.backLabel}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
