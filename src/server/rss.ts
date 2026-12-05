/**
 * RSS Feed Handler
 *
 * Generates W3C-valid RSS 2.0 XML from published blog posts.
 * Reads posts from the filesystem via loadAllBlogPosts() — the same source
 * the public /api/blog-posts endpoint uses — so the feed always reflects
 * the live post store without requiring a rebuild.
 */

import type { Request, RequestHandler, Response } from "express";
import { loadAllBlogPosts } from "./api/blog-posts/GET.js";

const FEED_TITLE = "WAVHub — Programmatic Audio Network Blog";
const FEED_DESCRIPTION =
  "Insights on programmatic audio advertising, transit media, and retail audio in the Philippines from the WAVHub team.";
const FEED_LANGUAGE = "en-PH";
const MAX_ITEMS = 100;

const XML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(s: string): string {
  return s.replace(/[&<>"']/g, (c: string): string => XML_ESCAPE_MAP[c]!);
}

function siteOrigin(req: Request): string {
  const env = process.env.PUBLIC_URL || process.env.SITE_URL;
  if (env) return env.replace(/\/+$/, "");
  return `${req.protocol}://${req.hostname}`;
}

/** Treat date-only strings (YYYY-MM-DD) as local midnight to avoid UTC-offset false-future */
function parsePublishDate(dateStr: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return new Date(`${dateStr}T00:00:00`);
  return new Date(dateStr);
}

function buildFeedXml(
  posts: Array<{ title: string; excerpt: string; slug: string; publishedAt: string }>,
  origin: string
): string {
  const lastBuildDate =
    posts.length > 0
      ? parsePublishDate(posts[0].publishedAt).toUTCString()
      : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const link = `${origin}/blog/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        `      <pubDate>${parsePublishDate(post.publishedAt).toUTCString()}</pubDate>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const selfLink = `${origin}/feed.xml`;

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(FEED_TITLE)}</title>`,
    `    <link>${escapeXml(origin)}</link>`,
    `    <description>${escapeXml(FEED_DESCRIPTION)}</description>`,
    `    <language>${FEED_LANGUAGE}</language>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml"/>`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

export const rssHandler: RequestHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const origin = siteOrigin(req);
    const now = new Date();

    const all = await loadAllBlogPosts();
    const published = all
      .filter((p) => {
        if (!p.published) return false;
        if (typeof p.slug !== "string" || p.slug === "") return false;
        if (typeof p.publishedAt !== "string" || p.publishedAt === "") return false;
        const d = parsePublishDate(p.publishedAt);
        return !Number.isNaN(d.getTime()) && d <= now;
      })
      .sort((a, b) => parsePublishDate(b.publishedAt).getTime() - parsePublishDate(a.publishedAt).getTime())
      .slice(0, MAX_ITEMS)
      .map((p) => ({
        title: String(p.title ?? ""),
        excerpt: String(p.excerpt ?? ""),
        slug: p.slug,
        publishedAt: p.publishedAt,
      }));

    const xml = buildFeedXml(published, origin);

    res
      .set("Content-Type", "application/rss+xml; charset=utf-8")
      .set("Cache-Control", "public, max-age=3600")
      .send(xml);
  } catch (err: unknown) {
    console.error("rss.feed.failed", {
      url: req.originalUrl,
      error: err instanceof Error ? err.stack : String(err),
    });
    res
      .status(500)
      .set("Content-Type", "application/rss+xml; charset=utf-8")
      .send(
        '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Error</title></channel></rss>'
      );
  }
};
