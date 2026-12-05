import type { Request, Response } from 'express';
import { sendEmail } from '@/server/email';
import { requireAdmin } from '@/server/auth-middleware';
import { buildNewsletterHtml, buildNewsletterSubject } from '@/server/newsletter-template';
import { loadAllBlogPosts } from '@/server/api/blog-posts/GET.js';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const {
        blogSlug, blogTitle, blogExcerpt, blogContent, blogAuthor,
        blogCategory, blogPublishedAt, blogTags, customSubject, previewText, testEmail,
      } = req.body as {
        blogSlug: string; blogTitle: string; blogExcerpt?: string;
        blogContent?: string; blogAuthor?: string; blogCategory?: string;
        blogPublishedAt?: string; blogTags?: string[];
        customSubject?: string; previewText?: string; testEmail: string;
      };

      if (!testEmail) return res.status(400).json({ error: 'testEmail is required' });
      if (!blogSlug || !blogTitle) return res.status(400).json({ error: 'blogSlug and blogTitle are required' });

      // Fetch full post from disk as safety net
      const allPosts = await loadAllBlogPosts();
      const post = allPosts.find((p) => p.slug === blogSlug);

      const finalContent  = (blogContent && blogContent.trim())   ? blogContent  : (post?.content  ?? '');
      const finalExcerpt  = (blogExcerpt && blogExcerpt.trim())   ? blogExcerpt  : (post?.excerpt  ?? '');
      const finalAuthor   = (blogAuthor  && blogAuthor.trim())    ? blogAuthor   : (post?.author   ?? 'WAVHub Team');
      const finalCategory = (blogCategory && blogCategory.trim()) ? blogCategory : (post?.category ?? 'Insights');
      const finalDate     = (blogPublishedAt && blogPublishedAt.trim()) ? blogPublishedAt : (post?.publishedAt ?? new Date().toISOString());
      const finalTags     = (blogTags && blogTags.length > 0)     ? blogTags     : (post?.tags     ?? []);

      // Always use the canonical production URL so CTA deep-links resolve correctly.
      const siteUrl = 'https://wavhub.global';
      const subject = `[TEST] ${buildNewsletterSubject({ title: blogTitle, customSubject })}`;
      const html = buildNewsletterHtml({
        title: blogTitle,
        excerpt: finalExcerpt,
        content: finalContent,
        slug: blogSlug,
        author: finalAuthor,
        category: finalCategory,
        publishedAt: finalDate,
        tags: finalTags,
        unsubscribeUrl: `${siteUrl}/unsubscribe?token=test-preview`,
        previewText,
        customSubject,
        siteUrl,
      });

      await sendEmail({ to: testEmail, subject, html, fromName: 'WAVHub Insights [TEST]' });
      res.json({ success: true, message: `Test email sent to ${testEmail}` });
    } catch (err) {
      console.error('newsletter.test.error', err);
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to send test email' });
    }
  },
];
