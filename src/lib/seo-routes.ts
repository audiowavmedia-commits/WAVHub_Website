/**
 * Publicly crawlable static routes for /sitemap.xml and /llms.txt, derived
 * from the page registry (src/lib/page-seo.ts) so the sitemap and page
 * metadata can never disagree. Non-indexable pages (privacy, terms) are
 * excluded. Blog posts are added by the server at request time, because
 * posts can be published from the admin without a rebuild.
 */
import { pages } from './page-seo';

export interface SeoRoute {
  path: string;
  label?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
  lastmod?: string;
}

export const seoRoutes: SeoRoute[] = pages
  .filter((p) => p.indexable)
  .map((p) => ({
    path: p.path,
    label: p.name,
    lastmod: p.dateModified,
    changefreq: p.path === '/' || p.path === '/blog' ? 'weekly' : 'monthly',
    priority: p.priority ?? 0.5,
  }));
