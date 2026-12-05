import { Link } from 'react-router';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const platformLinks: { label: string; href: string; external: boolean; logoSrc: string; logoAlt: string; logoHeight: number; logoMaxWidth: number }[] = [
  // FOOTER SIZES — balanced to match visual weight in reference screenshot.
  //   WAVDesk      519×388  → 1.34:1  — 28h × 38w
  //   WAVFlow6 NXT 2172×724 → 3.00:1  — 28h × 84w
  //   WAVMerlaud   1200×1200 → 1.00:1 — 36h × 36w  (square badge — needs more height to read at same weight)
  { label: 'WAVDesk',      href: '/advertisers',            external: false, logoSrc: '/airo-assets/images/pages/nav/wavdesk-logo',      logoAlt: 'WAVDesk — Programmatic Audio Advertising', logoHeight: 28, logoMaxWidth: 38  },
  { label: 'WAVFlow6 NXT', href: 'https://wavflow.co/',     external: true,  logoSrc: '/airo-assets/images/pages/nav/wavflow6-nxt-logo', logoAlt: 'WAVFlow6 NXT — Play the Room',              logoHeight: 28, logoMaxWidth: 84  },
  { label: 'WAVMerlaud',   href: 'https://wavmerlaud.com/', external: true,  logoSrc: '/airo-assets/images/pages/wavmerlaud/logo',       logoAlt: 'WAVMerlaud — Compliance Technology',       logoHeight: 38, logoMaxWidth: 38  },
];

const companyLinks = [
{ label: 'Our Story', href: '/our-story' },
{ label: 'Partners', href: '/partners' },
{ label: 'Press', href: '/press' },
{ label: 'Blog', href: '/blog' }];

const socialLinks = [
{ href: 'https://www.facebook.com/150185871789719', label: 'Facebook', Icon: Facebook },
{ href: 'https://www.instagram.com/wavhub.global/', label: 'Instagram', Icon: Instagram },
{ href: 'https://www.linkedin.com/company/13203858/', label: 'LinkedIn', Icon: Linkedin },
{
  href: 'https://www.x.com/WAVCarlos?s=09',
  label: 'X / Twitter',
  Icon: () =>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>

}];

const linkClass = "text-sm transition-colors duration-150";
const linkStyle = { color: 'hsl(var(--footer-text))' };
const linkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {e.currentTarget.style.color = 'hsl(var(--foreground))';};
const linkLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {e.currentTarget.style.color = 'hsl(var(--footer-text))';};

export default function Footer() {
  return (
    <footer className="xmas-footer-border" style={{ background: 'var(--footer-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 sm:pt-16 pb-10">

        {/* ── Main grid ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-6 mb-12 lg:mb-14">

          {/* Brand — 4 cols */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-4 flex flex-col gap-5">
            <Link to="/" className="flex items-center w-fit">
              <img
                src="/assets/WAVhub transparent.png"
                alt="WAVHub"
                className="block h-auto w-auto object-contain"
                style={{ maxHeight: '44px', maxWidth: '44px' }}
                width={44}
                height={44}
                loading="lazy" />
              
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'hsl(var(--footer-text))' }}>
              Your DSP Stops at the Screen. We Don't. WAVDesk carries your message into the store, where the purchase happens.
            </p>
            <div className="flex items-center gap-4 mt-1">
              {socialLinks.map(({ href, label, Icon }) =>
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-colors duration-150"
                style={{ color: 'hsl(var(--footer-subtle))' }}
                onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--footer-accent-bar)';}}
                onMouseLeave={(e) => {e.currentTarget.style.color = 'hsl(var(--footer-subtle))';}}>
                
                  <Icon size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Platform — 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'hsl(var(--footer-dim))' }}>
              Platform
            </h3>
            <ul className="flex flex-col gap-4">
              {platformLinks.map((link) => {
                const logo = (
                  <img
                    src={link.logoSrc}
                    alt={link.logoAlt}
                    className="block object-contain"
                    style={{
                      height: `${link.logoHeight}px`,
                      width: 'auto',
                      maxWidth: `${link.logoMaxWidth}px`,
                      opacity: 0.75,
                      transition: 'opacity 0.15s ease',
                    }}
                    loading="lazy"
                    width={link.logoMaxWidth}
                    height={link.logoHeight}
                  />
                );
                return (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="inline-block"
                        onMouseEnter={(e) => { (e.currentTarget.querySelector('img') as HTMLImageElement | null)!.style.opacity = '1'; }}
                        onMouseLeave={(e) => { (e.currentTarget.querySelector('img') as HTMLImageElement | null)!.style.opacity = '0.75'; }}
                      >
                        {logo}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        aria-label={link.label}
                        className="inline-block"
                        onMouseEnter={(e) => { (e.currentTarget.querySelector('img') as HTMLImageElement | null)!.style.opacity = '1'; }}
                        onMouseLeave={(e) => { (e.currentTarget.querySelector('img') as HTMLImageElement | null)!.style.opacity = '0.75'; }}
                      >
                        {logo}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company — 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'hsl(var(--footer-dim))' }}>
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) =>
              <li key={link.href}>
                  <Link to={link.href} className={linkClass} style={linkStyle}
                onMouseEnter={linkHover} onMouseLeave={linkLeave}>
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Find Us — 4 cols */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'hsl(var(--footer-dim))' }}>
              Find Us
            </h3>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" style={{ color: 'var(--footer-accent-bar)' }}>
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <address className="text-sm not-italic leading-relaxed" style={{ color: 'hsl(var(--footer-text))' }}>118 Brgy. Ulat, Silang, Cavite 4118, Philippines<br />Silang, Cavite 4118<br />Philippines



                </address>
              </li>
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" style={{ color: 'var(--footer-accent-bar)' }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div className="text-sm leading-relaxed" style={{ color: 'hsl(var(--footer-text))' }}>
                  <p>Mon: 10:00 AM – 12:00 AM</p>
                  <p>Tue – Fri: 10:00 AM – 5:00 PM</p>
                  <p className="mt-2 text-xs" style={{ color: 'hsl(var(--footer-dim))' }}>Serving the Philippines</p>
                </div>
              </li>
              <li>
                <a
                  href="mailto:inquire@wav.global"
                  className="text-sm transition-colors duration-150"
                  style={{ color: 'hsl(var(--footer-text))' }}
                  onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--footer-accent-bar)';}}
                  onMouseLeave={(e) => {e.currentTarget.style.color = 'hsl(var(--footer-text))';}}>
                  
                  inquire@wav.global
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ── Bottom bar ────────────────────────────────────────────── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid hsl(var(--footer-divider))' }}>
          
          <p className="text-xs" style={{ color: 'hsl(var(--footer-dim))' }}>
            © 2026 WAVHub™. All rights reserved.
          </p>
          <p className="xmas-text-shimmer text-xs font-medium tracking-wide">
            🎄 Maligayang Pasko
          </p>
          <div className="flex items-center gap-6">
            {[{ to: '/privacy', label: 'Privacy Policy' }, { to: '/terms', label: 'Terms' }].map(({ to, label }) =>
            <Link
              key={to}
              to={to}
              className="text-xs transition-colors"
              style={{ color: 'hsl(var(--footer-dim))' }}
              onMouseEnter={(e) => {e.currentTarget.style.color = 'hsl(var(--footer-text))';}}
              onMouseLeave={(e) => {e.currentTarget.style.color = 'hsl(var(--footer-dim))';}}>
              
                {label}
              </Link>
            )}
          </div>
        </div>

      </div>
    </footer>);

}