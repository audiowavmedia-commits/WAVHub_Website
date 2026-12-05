/**
 * GET /api/admin/analytics
 * Returns aggregated analytics for the admin dashboard.
 * Protected: admin only.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers, newsletterLog, emailOpenLog, emailClickLog, socialHooks, hookClickLog } from '@/server/db/schema';
import { sql, desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';
import { loadAllBlogPosts } from '@/server/api/blog-posts/GET.js';

export default [
  requireAdmin,
  async function handler(_req: Request, res: Response) {
    try {
      // ── Subscriber stats ────────────────────────────────────────────────────
      const allSubs = await db.select().from(subscribers);
      const activeSubs = allSubs.filter((s) => s.active);
      const inactiveSubs = allSubs.filter((s) => !s.active);

      // Subscriber growth: group by month (last 6 months)
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

      const recentSubs = allSubs
        .filter((s) => new Date(s.subscribedAt) >= sixMonthsAgo)
        .sort((a, b) => new Date(a.subscribedAt).getTime() - new Date(b.subscribedAt).getTime());

      // Build monthly buckets
      const monthlyGrowth: Record<string, number> = {};
      for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        monthlyGrowth[key] = 0;
      }
      recentSubs.forEach((s) => {
        const d = new Date(s.subscribedAt);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        if (key in monthlyGrowth) monthlyGrowth[key]++;
      });

      const subscriberGrowth = Object.entries(monthlyGrowth).map(([month, count]) => ({
        month,
        label: new Date(month + '-01').toLocaleString('en-PH', { month: 'short', year: '2-digit' }),
        count,
      }));

      // ── Campaign stats ──────────────────────────────────────────────────────
      const campaigns = await db
        .select()
        .from(newsletterLog)
        .orderBy(desc(newsletterLog.sentAt));

      const totalDelivered = campaigns.reduce((s, c) => s + c.recipientCount, 0);

      // Open counts per campaign
      const openCounts = await db
        .select({
          campaignId: emailOpenLog.campaignId,
          opens: sql<number>`COUNT(DISTINCT ${emailOpenLog.subscriberEmail})`.as('opens'),
        })
        .from(emailOpenLog)
        .groupBy(emailOpenLog.campaignId);

      const openMap: Record<number, number> = {};
      openCounts.forEach((r) => { openMap[r.campaignId] = Number(r.opens); });

      // Click counts per campaign
      const clickCounts = await db
        .select({
          campaignId: emailClickLog.campaignId,
          clicks: sql<number>`COUNT(DISTINCT ${emailClickLog.subscriberEmail})`.as('clicks'),
        })
        .from(emailClickLog)
        .groupBy(emailClickLog.campaignId);

      const clickMap: Record<number, number> = {};
      clickCounts.forEach((r) => { clickMap[r.campaignId] = Number(r.clicks); });

      const campaignStats = campaigns.map((c) => {
        const opens = openMap[c.id] ?? 0;
        const clicks = clickMap[c.id] ?? 0;
        const openRate = c.recipientCount > 0 ? Math.round((opens / c.recipientCount) * 100) : 0;
        const clickRate = c.recipientCount > 0 ? Math.round((clicks / c.recipientCount) * 100) : 0;
        return {
          id: c.id,
          title: c.blogTitle,
          sentAt: c.sentAt,
          recipients: c.recipientCount,
          opens,
          clicks,
          openRate,
          clickRate,
          sentBy: c.sentBy,
        };
      });

      const totalOpens = Object.values(openMap).reduce((s, v) => s + v, 0);
      const avgOpenRate = totalDelivered > 0 ? Math.round((totalOpens / totalDelivered) * 100) : 0;

      // ── Blog stats ──────────────────────────────────────────────────────────
      const posts = await loadAllBlogPosts();
      const publishedPosts = posts.filter((p) => p.published);

      // Posts by category
      const categoryMap: Record<string, number> = {};
      publishedPosts.forEach((p) => {
        const cat = p.category || 'Uncategorized';
        categoryMap[cat] = (categoryMap[cat] ?? 0) + 1;
      });
      const postsByCategory = Object.entries(categoryMap)
        .sort((a, b) => b[1] - a[1])
        .map(([category, count]) => ({ category, count }));

      // ── Hooks stats ─────────────────────────────────────────────────────────
      const allHooks = await db.select().from(socialHooks);
      const activeHooks = allHooks.filter((h) => h.active);

      const hookClicks = await db
        .select({
          hookId: hookClickLog.hookId,
          clicks: sql<number>`COUNT(*)`.as('clicks'),
        })
        .from(hookClickLog)
        .groupBy(hookClickLog.hookId);

      const hookClickMap: Record<number, number> = {};
      hookClicks.forEach((r) => { hookClickMap[r.hookId] = Number(r.clicks); });

      const totalHookClicks = Object.values(hookClickMap).reduce((s, v) => s + v, 0);

      // By platform
      const platformMap: Record<string, { count: number; clicks: number }> = {};
      activeHooks.forEach((h) => {
        const p = h.platform;
        if (!platformMap[p]) platformMap[p] = { count: 0, clicks: 0 };
        platformMap[p].count++;
        platformMap[p].clicks += hookClickMap[h.id] ?? 0;
      });
      const hooksByPlatform = Object.entries(platformMap)
        .sort((a, b) => b[1].clicks - a[1].clicks)
        .map(([platform, data]) => ({ platform, ...data }));

      res.json({
        subscribers: {
          total: allSubs.length,
          active: activeSubs.length,
          inactive: inactiveSubs.length,
          growth: subscriberGrowth,
        },
        campaigns: {
          total: campaigns.length,
          totalDelivered,
          totalOpens,
          avgOpenRate,
          list: campaignStats,
        },
        blog: {
          total: posts.length,
          published: publishedPosts.length,
          draft: posts.length - publishedPosts.length,
          byCategory: postsByCategory,
        },
        hooks: {
          total: activeHooks.length,
          totalClicks: totalHookClicks,
          byPlatform: hooksByPlatform,
        },
      });
    } catch (err) {
      console.error('analytics.error', err);
      res.status(500).json({ error: 'Failed to load analytics' });
    }
  },
];
