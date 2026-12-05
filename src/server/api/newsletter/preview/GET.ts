/**
 * GET /api/newsletter/preview?slug=:slug
 * Returns the rendered newsletter HTML for a blog post so the admin can
 * preview exactly what subscribers will receive before sending.
 * Protected — admin only.
 */
import type { Request, Response } from 'express';
import { requireAdmin } from '@/server/auth-middleware';
import { buildNewsletterHtml, buildNewsletterSubject } from '@/server/newsletter-template';
import { loadAllBlogPosts } from '@/server/api/blog-posts/GET.js';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const slug = typeof req.query.slug === 'string' ? req.query.slug : '';
      if (!slug) {
        return res.status(400).json({ error: 'slug query param is required' });
      }

      const allPosts = await loadAllBlogPosts();
      const post = allPosts.find((p) => p.slug === slug);
      if (!post) {
        return res.status(404).json({ error: `Post "${slug}" not found` });
      }

      // Always use the canonical production URL so CTA deep-links resolve correctly.
      const siteUrl = 'https://wavhub.global';
      const subject = buildNewsletterSubject({ title: post.title });

      const html = buildNewsletterHtml({
        title: post.title,
        excerpt: post.excerpt,
        content: post.content ?? '',
        slug: post.slug,
        author: post.author ?? 'WAVHub Team',
        category: post.category ?? 'Insights',
        publishedAt: post.publishedAt ?? new Date().toISOString(),
        tags: post.tags ?? [],
        unsubscribeUrl: `${siteUrl}/unsubscribe?token=preview`,
        previewText: post.excerpt,
        siteUrl,
      });

      // Return both the HTML and the subject so the admin UI can show both
      // Accept: application/json → JSON wrapper; otherwise raw HTML (for iframe)
      const wantsJson = (req.headers.accept ?? '').includes('application/json');
      if (wantsJson) {
        return res.json({ subject, html });
      }
      res.set('Content-Type', 'text/html; charset=utf-8').send(html);
    } catch (err) {
      console.error('newsletter.preview.error', err);
      res.status(500).json({ error: 'Failed to render preview' });
    }
  },
];
