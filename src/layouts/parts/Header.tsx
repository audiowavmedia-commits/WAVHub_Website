import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

// Bulletproof external navigation — bypasses React Router interception
// and works in all browsers including Chrome's popup blocker
const openExternal = (url: string) => {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const navItems: { href: string; label: string; external: boolean; logoSrc?: string; logoAlt?: string; logoHeight?: number; logoMaxWidth?: number; mobileLogoHeight?: number; mobileLogoMaxWidth?: number }[] = [
  { href: '/',                       label: 'Home',         external: false },
  {
    href: '/advertisers',
    label: 'WAVDesk',
    external: false,
    logoSrc: '/airo-assets/images/pages/nav/wavdesk-logo',
    logoAlt: 'WAVDesk — Programmatic Audio Advertising',
    // FINAL SIZE — do not change. 519×388px source (1.34:1 ratio). 28px tall, 37px wide.
    logoHeight: 28,
    logoMaxWidth: 37,
    // Mobile — matches desktop final size.
    mobileLogoHeight: 28,
    mobileLogoMaxWidth: 37,
  },
  {
    href: 'https://wavflow.co/',
    label: 'WAVFlow6 NXT',
    external: true,
    logoSrc: '/airo-assets/images/pages/nav/wavflow6-nxt-logo',
    logoAlt: 'WFlow6 NXT — Play the Room',
    // FINAL SIZE — do not change. 2172×724px source (3.00:1 ratio). 36px tall, 106px wide.
    logoHeight: 36,
    logoMaxWidth: 106,
    // Mobile — matches desktop final size.
    mobileLogoHeight: 36,
    mobileLogoMaxWidth: 106,
  },
  {
    href: 'https://wavmerlaud.com/',
    label: 'WAVMerlaud',
    external: true,
    logoSrc: '/airo-assets/images/pages/wavmerlaud/logo',
    logoAlt: 'WAVMerlaud — Compliance Technology',
    // FINAL SIZE — do not change. 1200×1200px source (1.00:1 ratio). 43px tall, 43px wide.
    logoHeight: 43,
    logoMaxWidth: 43,
    // Mobile — matches desktop final size.
    mobileLogoHeight: 43,
    mobileLogoMaxWidth: 43,
  },
  { href: '/blog',                   label: 'Blog',         external: false },
  { href: '/our-story',              label: 'Our Story',    external: false },
  { href: '/partners',               label: 'Partners',     external: false },
  { href: '/press',                  label: 'Press',        external: false },
  { href: '/resources',              label: 'Resources',    external: false },
];



export default function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
  href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(8,8,8,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: '1px solid transparent',
        boxShadow: scrolled ?
        '0 4px 24px 0 rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.04)' :
        'none',
        willChange: 'background, backdrop-filter, box-shadow',
      }}>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex h-18 items-center justify-between" style={{ height: '72px' }}>

          {/* Logo — WAVDesk product logo on /advertisers, WAVHub mark everywhere else */}
          <Link to="/" className="flex items-center shrink-0 group">
            {location.pathname.startsWith('/advertisers') ? (
              <img
                src="/airo-assets/images/pages/advertisers/wavdesk-logo"
                alt="WAVDesk"
                className="block h-auto w-auto object-contain self-center"
                style={{ maxHeight: '36px', maxWidth: '100px', opacity: 0.9 }}
                width={100}
                height={36}
                fetchPriority="high"
                loading="eager" />
            ) : (
              <img
                src="/airo-assets/images/layouts/header/wavhub"
                alt="WAVHub"
                className="block h-auto w-auto object-contain self-center"
                style={{ maxHeight: '44px', maxWidth: '44px' }}
                width={44}
                height={44}
                fetchPriority="high"
                loading="eager" />
            )}
            






            {/* Christmas whisper — beside logo, desktop only */}
            <span
              className="xmas-text-shimmer hidden lg:block text-[10px] font-semibold tracking-wide ml-2 leading-none"
              aria-hidden="true"
            >
              Maligayang Pasko ✦
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navItems.map((item) =>
            item.external ?
            <button
              key={item.href}
              type="button"
              onClick={() => openExternal(item.href)}
              className="relative px-3.5 py-2 text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer bg-transparent border-0 flex items-center"
              style={{
                color: 'var(--nav-text)',
                textShadow: item.logoSrc ? 'none' : 'var(--nav-text-shadow)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--nav-text-hover)';
                if (item.logoSrc) {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) { img.style.filter = 'brightness(1.15) drop-shadow(0 0 8px rgba(255,255,255,0.35))'; img.style.opacity = '1'; }
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--nav-text)';
                if (item.logoSrc) {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) { img.style.filter = 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))'; img.style.opacity = '0.92'; }
                }
              }}>
              {item.logoSrc ? (
                <img
                  src={item.logoSrc}
                  alt={item.logoAlt ?? item.label}
                  className="block object-contain"
                  style={{
                    height: `${item.logoHeight ?? 28}px`,
                    width: 'auto',
                    maxWidth: `${item.logoMaxWidth ?? 110}px`,
                    opacity: 0.92,
                    filter: 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))',
                    transition: 'filter 0.15s ease, opacity 0.15s ease',
                  }}
                  loading="eager"
                  width={item.logoMaxWidth ?? 110}
                  height={item.logoHeight ?? 28} />
              ) : item.label}
            </button> :

            <Link
              key={item.href}
              to={item.href}
              className="relative px-3.5 py-2 text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap flex items-center"
              style={{
                color: isActive(item.href) ? '#b8f04a' : 'var(--nav-text)',
                textShadow: item.logoSrc ? 'none' : isActive(item.href) ? '0 0 10px rgba(184,240,74,0.55)' : 'var(--nav-text-shadow)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--nav-text-hover)';
                if (item.logoSrc) {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) { img.style.filter = 'brightness(1.15) drop-shadow(0 0 8px rgba(255,255,255,0.35))'; img.style.opacity = '1'; }
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive(item.href) ? '#b8f04a' : 'var(--nav-text)';
                if (item.logoSrc) {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) { img.style.filter = 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))'; img.style.opacity = '0.92'; }
                }
              }}>
              {item.logoSrc ? (
                <img
                  src={item.logoSrc}
                  alt={item.logoAlt ?? item.label}
                  className="block object-contain"
                  style={{
                    height: `${item.logoHeight ?? 16}px`,
                    width: 'auto',
                    maxWidth: `${item.logoMaxWidth ?? 40}px`,
                    opacity: 0.92,
                    filter: 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))',
                    transition: 'filter 0.15s ease, opacity 0.15s ease',
                  }}
                  loading="eager"
                  width={item.logoMaxWidth ?? 40}
                  height={item.logoHeight ?? 16} />
              ) : item.label}
            </Link>

            )}
          </nav>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
          <Link
              to="/contact-us"
              className="px-5 py-2 text-sm font-semibold rounded-full transition-all duration-150"
              style={{ color: '#111', background: '#f5c518', boxShadow: '0 2px 12px 0 rgba(245,197,24,0.3)' }}
              onMouseEnter={(e) => {e.currentTarget.style.opacity = '0.88';e.currentTarget.style.boxShadow = '0 4px 20px 0 rgba(245,197,24,0.45)';}}
              onMouseLeave={(e) => {e.currentTarget.style.opacity = '1';e.currentTarget.style.boxShadow = '0 2px 12px 0 rgba(245,197,24,0.3)';}}>
              Contact us
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-white"
            style={{ textShadow: 'var(--nav-text-shadow)', filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.8))' }}
            aria-label="Toggle menu">
            
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen &&
      <div
        className="lg:hidden"
        style={{
          background: 'rgba(8,8,8,0.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 8px 32px 0 rgba(0,0,0,0.8)',
          overscrollBehavior: 'contain',
          maxHeight: 'calc(100dvh - 72px)',
          overflowY: 'auto',
        }}>
        
          <nav className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-0.5" aria-label="Mobile navigation">
            {/* ── Platform logos ── */}
            <div className="flex flex-col gap-0.5 pb-2 mb-2" style={{ borderBottom: '1px solid hsl(var(--border))' }}>
              {navItems.filter(item => item.logoSrc).map((item) =>
              item.external ? (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => { openExternal(item.href); setMobileOpen(false); }}
                  className="px-4 py-3.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer bg-transparent border-0 text-left w-full flex items-center"
                  style={{ color: 'var(--nav-text)', minHeight: '48px' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--nav-text-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--nav-text)'}>
                  <img
                    src={item.logoSrc}
                    alt={item.logoAlt ?? item.label}
                    className="block object-contain"
                    style={{ height: `${item.mobileLogoHeight ?? 20}px`, width: 'auto', maxWidth: `${item.mobileLogoMaxWidth ?? 110}px`, opacity: 0.92, filter: 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))' }}
                    loading="lazy"
                    width={item.mobileLogoMaxWidth ?? 110}
                    height={item.mobileLogoHeight ?? 20} />
                </button>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className="px-4 py-3.5 text-sm font-semibold rounded-lg transition-colors flex items-center"
                  style={{ color: isActive(item.href) ? '#b8f04a' : 'var(--nav-text)', textShadow: isActive(item.href) ? '0 0 10px rgba(184,240,74,0.55)' : 'none', minHeight: '48px' }}
                  onClick={() => setMobileOpen(false)}>
                  <img
                    src={item.logoSrc}
                    alt={item.logoAlt ?? item.label}
                    className="block object-contain"
                    style={{ height: `${item.mobileLogoHeight ?? 20}px`, width: 'auto', maxWidth: `${item.mobileLogoMaxWidth ?? 100}px`, opacity: 0.92, filter: 'brightness(1) drop-shadow(0 0 4px rgba(255,255,255,0.15))' }}
                    loading="lazy"
                    width={item.mobileLogoMaxWidth ?? 100}
                    height={item.mobileLogoHeight ?? 20} />
                </Link>
              )
              )}
            </div>

            {/* ── Text nav items ── */}
            {navItems.filter(item => !item.logoSrc).map((item) =>
            item.external ? (
              <button
                key={item.href}
                type="button"
                onClick={() => { openExternal(item.href); setMobileOpen(false); }}
                className="px-4 py-3.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer bg-transparent border-0 text-left w-full flex items-center"
                style={{ color: 'var(--nav-text)', minHeight: '48px' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--nav-text-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--nav-text)'}>
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href}
                to={item.href}
                className="px-4 py-3.5 text-sm font-semibold rounded-lg transition-colors flex items-center"
                style={{ color: isActive(item.href) ? '#b8f04a' : 'var(--nav-text)', textShadow: isActive(item.href) ? '0 0 10px rgba(184,240,74,0.55)' : 'none', minHeight: '48px' }}
                onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            )
            )}
          {/* Mobile CTA */}
          <div className="pt-4 mt-2" style={{ borderTop: '1px solid hsl(var(--border))' }}>
            <Link
              to="/contact-us"
              className="flex items-center justify-center w-full px-5 py-3.5 rounded-full text-sm font-bold transition-opacity hover:opacity-90"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
              onClick={() => setMobileOpen(false)}>
              Contact us
            </Link>
          </div>
          </nav>
        </div>
      }
    </header>);

}