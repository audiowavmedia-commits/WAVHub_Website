import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import Website from '@/layouts/Website';
import ChristmasSparkle from '@/components/ChristmasSparkle';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>WAVHub — Programmatic Audio Network for Media Agencies | Philippines</title>
        <meta name="description" content="WAVHub is the Philippines' programmatic audio network for media agencies and trading desks — 500+ verified locations across pharmacy, transit, and retail. Agency-ready inventory. Verified delivery." />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1a1a1a" />
        <meta name="color-scheme" content="dark" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />

        {/* ── Google Fonts performance: preconnect before the stylesheet ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* ── LCP hero image: preload so the browser fetches it immediately ── */}
        <link
          rel="preload"
          as="image"
          href="/airo-assets/images/uploads/hero-u85e50lwik-1785146988495-file-3nmzjybl7m"
          fetchPriority="high"
        />

        {/* ── DNS-prefetch for third-party origins used across the site ── */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

        {/* ── RSS feed autodiscovery ── */}
        <link rel="alternate" type="application/rss+xml" title="WAVHub Blog" href="/feed.xml" />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      <ChristmasSparkle />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
