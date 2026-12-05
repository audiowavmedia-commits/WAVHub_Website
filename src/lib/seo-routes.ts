/**
 * Auto-synced registry of publicly-crawlable routes. Consumed by the
 * /sitemap.xml handler in src/server/entry.ts.
 *
 * DO NOT add or remove paths by hand. Static paths are mirrored here from
 * src/routes.tsx automatically whenever that file is edited (any manual
 * path edit would be overwritten on the next routes.tsx change). For sync
 * to pick up a route, its `path` must be a literal string starting with "/";
 * template literals and identifier refs are skipped, and dynamic-param routes
 * like "/products/:id" are excluded.
 *
 * The only fields safe to hand-edit are the per-entry metadata below, after a
 * sync:
 * - `priority` (0.0–1.0): Home = 1.0, main sections = 0.8, deep pages = 0.5.
 * - `changefreq` and `lastmod`.
 */

export interface SeoRoute {
  path: string;
  label?: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
  lastmod?: string;
}

export const seoRoutes: SeoRoute[] = [
  // ── Core pages ────────────────────────────────────────────────────────────
  { path: "/",              label: "Home",                                      changefreq: "weekly",  priority: 1.0, lastmod: "2026-11-23" },
  { path: "/advertisers",   label: "WAVDesk — Media Agency Buying",             changefreq: "monthly", priority: 0.9, lastmod: "2026-11-23" },
  { path: "/contact-us",    label: "Request a Demo",                            changefreq: "monthly", priority: 0.8, lastmod: "2026-10-15" },
  { path: "/resources",     label: "Resources & Planning Tools",                changefreq: "monthly", priority: 0.8, lastmod: "2026-10-15" },

  // ── Product / platform pages ──────────────────────────────────────────────
  { path: "/wavhub-records", label: "WAVHub Records — Music Publishing",        changefreq: "monthly", priority: 0.7, lastmod: "2026-10-15" },
  { path: "/wavmerlaud",     label: "WAVMerlaud — IP Public Address",           changefreq: "monthly", priority: 0.6, lastmod: "2026-10-15" },

  // ── Company pages ─────────────────────────────────────────────────────────
  { path: "/about",         label: "About WAVHub — Company Profile",            changefreq: "monthly", priority: 0.9, lastmod: "2026-11-23" },
  { path: "/our-story",     label: "Our Story — The Mission Behind WAVHub",     changefreq: "monthly", priority: 0.7, lastmod: "2026-11-23" },
  { path: "/press",         label: "Press & Media Kit",                         changefreq: "weekly",  priority: 0.8, lastmod: "2026-11-23" },
  { path: "/partners",      label: "Partner with WAVHub",                       changefreq: "monthly", priority: 0.8, lastmod: "2026-11-23" },

  // ── Blog ──────────────────────────────────────────────────────────────────
  { path: "/blog",          label: "WAV Insights — Programmatic Audio Blog",    changefreq: "daily",   priority: 0.8, lastmod: "2026-11-23" },

  // ── Legal ─────────────────────────────────────────────────────────────────
  { path: "/privacy",       label: "Privacy Policy",                            changefreq: "yearly",  priority: 0.3 },
  { path: "/terms",         label: "Terms of Use",                              changefreq: "yearly",  priority: 0.3 },
];
