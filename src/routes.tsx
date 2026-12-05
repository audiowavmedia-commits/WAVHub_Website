import { RouteObject, Navigate } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { lazy } from 'react';
import HomePage from './pages/index';
// SEO-critical pages: eager imports so SSR can collect Helmet tags without
// hitting a Suspense boundary. Lazy-loading these caused the scanner to miss
// all OG/Twitter/JSON-LD tags because renderToString can't await lazy chunks.
import WAVMerlaudPage  from './pages/wavmerlaud';
import WAVHubRecordsPage from './pages/wavhub-records';
import AdvertisersPage from './pages/advertisers';
import OurStoryPage    from './pages/our-story';
import ResourcesPage from './pages/resources';
import ContactUsPage   from './pages/contact-us';
import PressPage       from './pages/press';
import PartnersPage    from './pages/partners';
import AboutPage       from './pages/about';
import PrivacyPolicyPage from './pages/privacy';
import TermsOfUsePage  from './pages/terms';
// Blog is SEO-critical: eager import so SSR collects Helmet/JSON-LD tags.
// Lazy-loading caused the scanner to miss all meta/OG/JSON-LD on /blog.
import BlogPage from './pages/Blog';
import BlogPostPage from './pages/BlogPostPage';
// Non-indexed utility pages: safe to lazy-load (no SEO impact)
// After a new version of the site is deployed, a visitor who still has the old
// version open asks for page files that no longer exist. Instead of showing an
// error, reload once so they get the current version of the page they wanted.
const RELOAD_FLAG = 'wavhub:reloaded-for-update';
function loadPage<T>(importPage: () => Promise<T>): Promise<T> {
  return importPage().then(
    (mod) => {
      if (typeof window !== 'undefined') {
        window.sessionStorage?.removeItem(RELOAD_FLAG);
        window.sessionStorage?.removeItem('wavhub:stale-reload');
      }
      return mod;
    },
    (error) => {
      if (typeof window !== 'undefined' && !window.sessionStorage?.getItem(RELOAD_FLAG)) {
        window.sessionStorage?.setItem(RELOAD_FLAG, '1');
        window.location.reload();
        return new Promise<T>(() => {}); // keep the spinner until the reload lands
      }
      throw error;
    },
  );
}
const UnsubscribePage = lazy(() => loadPage(() => import('./pages/unsubscribe')));
const AdminDashboard = lazy(() => loadPage(() => import('./pages/admin/index')));
const AdminLoginPage = lazy(() => loadPage(() => import('./pages/admin/login')));
const AdminForgotPasswordPage = lazy(() => loadPage(() => import('./pages/admin/forgot-password')));
const AdminResetPasswordPage = lazy(() => loadPage(() => import('./pages/admin/reset-password')));
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
    loader: async ({ request }) => {
      try {
        const origin = typeof window !== 'undefined'
          ? window.location.origin
          : (process.env.PORT ? `http://127.0.0.1:${process.env.PORT}` : new URL(request.url).origin);
        const res = await fetch(`${origin}/api/blog-posts`);
        if (!res.ok) return { latestPosts: [] };
        const data = await res.json() as { posts: import('./lib/blog').BlogPost[] };
        const posts = (data.posts ?? [])
          .filter((p) => p.published)
          .slice(0, 3);
        return { latestPosts: posts };
      } catch {
        return { latestPosts: [] };
      }
    },
  },
  {
    // Alias so the header's /home nav link resolves correctly
    path: '/home',
    element: (
      <>
        <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
        <Navigate to="/" replace />
      </>
    ),
  },
  {
    path: '/wavmerlaud',
    element: <WAVMerlaudPage />,
  },
  {
    path: '/wavhub-records',
    element: <WAVHubRecordsPage />,
  },
  {
    path: '/advertisers',
    element: <AdvertisersPage />,
  },
  {
    path: '/resources',
    element: <ResourcesPage />,
  },
  {
    // Canonical clean path
    path: '/our-story',
    element: <OurStoryPage />,
  },
  {
    // Legacy alias — redirects to canonical; noindex so crawlers don't index the alias
    path: '/our-story-1',
    element: (
      <>
        <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
        <Navigate to="/our-story" replace />
      </>
    ),
  },

  {
    path: '/contact-us',
    element: <ContactUsPage />,
  },
  {
    path: '/press',
    element: <PressPage />,
  },
  {
    path: '/partners',
    element: <PartnersPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/privacy',
    element: <PrivacyPolicyPage />,
  },
  {
    path: '/terms',
    element: <TermsOfUsePage />,
  },
  {
    path: '/blog',
    element: <BlogPage />,
    loader: async ({ request }) => {
      try {
        const origin = typeof window !== 'undefined'
          ? window.location.origin
          : (process.env.PORT ? `http://127.0.0.1:${process.env.PORT}` : new URL(request.url).origin);
        const res = await fetch(`${origin}/api/blog-posts`);
        if (!res.ok) return {};
        const data = await res.json() as { posts: import('./lib/blog').BlogPost[] };
        return { posts: data.posts ?? [] };
      } catch {
        return {};
      }
    },
  },
  {
    path: '/blog/:slug',
    element: <BlogPostPage />,
    loader: async ({ params, request }) => {
      try {
        // During SSR the fetch needs an absolute URL; on the client a relative path works.
        // We derive the origin from the incoming request URL so it works on any host.
        const origin = typeof window !== 'undefined'
          ? window.location.origin
          : (process.env.PORT ? `http://127.0.0.1:${process.env.PORT}` : new URL(request.url).origin);
        const res = await fetch(`${origin}/api/blog-posts/${params.slug}`);
        if (!res.ok) return { post: null };
        const data = await res.json() as { post: import('./lib/blog').BlogPost | null };
        return { post: data.post ?? null };
      } catch {
        return { post: null };
      }
    },
  },
  {
    path: '/admin',
    element: (
      <>
        <Helmet><title>Admin Dashboard — WAVHub</title><meta name="robots" content="noindex,nofollow" /></Helmet>
        <AdminDashboard />
      </>
    ),
  },
  {
    path: '/admin/login',
    element: (
      <>
        <Helmet><title>Admin Login — WAVHub</title><meta name="robots" content="noindex,nofollow" /></Helmet>
        <AdminLoginPage />
      </>
    ),
  },
  {
    path: '/admin/forgot-password',
    element: (
      <>
        <Helmet><title>Forgot Password — WAVHub Admin</title><meta name="robots" content="noindex,nofollow" /></Helmet>
        <AdminForgotPasswordPage />
      </>
    ),
  },
  {
    path: '/admin/reset-password',
    element: (
      <>
        <Helmet><title>Reset Password — WAVHub Admin</title><meta name="robots" content="noindex,nofollow" /></Helmet>
        <AdminResetPasswordPage />
      </>
    ),
  },
  {
    // Legacy redirect — noindex so crawlers don't index this dead-end path
    path: '/blogpostpage',
    element: (
      <>
        <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
        <Navigate to="/blog" replace />
      </>
    ),
  },
  {
    // Utility page — not indexable
    path: '/unsubscribe',
    element: (
      <>
        <Helmet><title>Unsubscribe — WAVHub Insights</title><meta name="robots" content="noindex,nofollow" /></Helmet>
        <UnsubscribePage />
      </>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/advertisers' | '/our-story' | '/wavmerlaud';

export type Params = Record<string, string | undefined>;
