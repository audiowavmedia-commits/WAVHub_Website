import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers, newsletterLog } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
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
        blogCategory, blogPublishedAt, blogTags, customSubject, previewText,
      } = req.body as {
        blogSlug: string; blogTitle: string; blogExcerpt?: string;
        blogContent?: string; blogAuthor?: string; blogCategory?: string;
        blogPublishedAt?: string; blogTags?: string[];
        customSubject?: string; previewText?: string;
      };

      if (!blogSlug || !blogTitle) {
        return res.status(400).json({ error: 'blogSlug and blogTitle are required' });
      }

      // Always fetch the full post from disk so content/tags are never empty
      // even if the client sent a partial payload.
      const allPosts = await loadAllBlogPosts();
      const post = allPosts.find((p) => p.slug === blogSlug);

      const finalContent  = (blogContent && blogContent.trim())  ? blogContent  : (post?.content  ?? '');
      const finalExcerpt  = (blogExcerpt && blogExcerpt.trim())  ? blogExcerpt  : (post?.excerpt  ?? '');
      const finalAuthor   = (blogAuthor  && blogAuthor.trim())   ? blogAuthor   : (post?.author   ?? 'WAVHub Team');
      const finalCategory = (blogCategory && blogCategory.trim()) ? blogCategory : (post?.category ?? 'Insights');
      const finalDate     = (blogPublishedAt && blogPublishedAt.trim()) ? blogPublishedAt : (post?.publishedAt ?? new Date().toISOString());
      const finalTags     = (blogTags && blogTags.length > 0)    ? blogTags     : (post?.tags     ?? []);

      const activeSubscribers = await db
        .select()
        .from(subscribers)
        .where(eq(subscribers.active, true));

      if (activeSubscribers.length === 0) {
        return res.json({ success: true, sent: 0, total: 0, message: 'No active subscribers' });
      }

      const subject = buildNewsletterSubject({ title: blogTitle, customSubject });
      let sent = 0;
      const errors: string[] = [];

      // Always use the canonical production URL so CTA deep-links resolve correctly
      // regardless of proxy headers or preview environment.
      const siteUrl = 'https://wavhub.global';

      // Insert log entry first so we have the campaignId for tracking pixels
      const [logEntry] = await db.insert(newsletterLog).values({
        blogSlug, blogTitle, recipientCount: 0, sentBy: 'admin',
      }).$returningId();
      const campaignId = logEntry?.id;

      for (const sub of activeSubscribers) {
        try {
          const token = sub.unsubscribeToken ?? '';
          const unsubscribeUrl = `${siteUrl}/unsubscribe?token=${token}`;
          const html = buildNewsletterHtml({
            title: blogTitle,
            excerpt: finalExcerpt,
            content: finalContent,
            slug: blogSlug,
            author: finalAuthor,
            category: finalCategory,
            publishedAt: finalDate,
            tags: finalTags,
            unsubscribeUrl,
            previewText,
            customSubject,
            siteUrl,
            campaignId,
            subscriberToken: token,
          });
          await sendEmail({ to: sub.email, subject, html, fromName: 'WAVHub Insights' });
          sent++;
        } catch (err) {
          errors.push(`${sub.email}: ${err instanceof Error ? err.message : String(err)}`);
        }
      }

      // Update recipient count
      if (campaignId) {
        await db.update(newsletterLog)
          .set({ recipientCount: sent })
          .where(eq(newsletterLog.id, campaignId));
      }

      res.json({
        success: true, sent, total: activeSubscribers.length,
        errors: errors.length > 0 ? errors : undefined,
      });
    } catch (err) {
      console.error('newsletter.send.error', err);
      res.status(500).json({ error: 'Failed to send newsletter' });
    }
  },
];
