/**
 * GET /api/admin/hooks/:id/stats
 * Per-hook analytics: total clicks, clicks by day (last 14 days), top referrers.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { socialHooks, hookClickLog } from '@/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

      const [hook] = await db.select().from(socialHooks).where(eq(socialHooks.id, id)).limit(1);
      if (!hook) return res.status(404).json({ error: 'Hook not found' });

      const since = new Date();
      since.setDate(since.getDate() - 13);

      const allClicks = await db
        .select()
        .from(hookClickLog)
        .where(eq(hookClickLog.hookId, id))
        .orderBy(desc(hookClickLog.clickedAt));

      // Daily buckets (last 14 days)
      const dailyMap: Record<string, number> = {};
      for (let i = 13; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        dailyMap[key] = 0;
      }
      allClicks
        .filter((c) => new Date(c.clickedAt) >= since)
        .forEach((c) => {
          const key = new Date(c.clickedAt).toISOString().slice(0, 10);
          if (key in dailyMap) dailyMap[key]++;
        });

      const daily = Object.entries(dailyMap).map(([date, count]) => ({
        date,
        label: new Date(date).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' }),
        count,
      }));

      // Top referrers
      const refMap: Record<string, number> = {};
      allClicks.forEach((c) => {
        const ref = c.referrer ? new URL(c.referrer).hostname : 'Direct';
        refMap[ref] = (refMap[ref] ?? 0) + 1;
      });
      const topReferrers = Object.entries(refMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([source, count]) => ({ source, count }));

      res.json({
        hook,
        totalClicks: allClicks.length,
        daily,
        topReferrers,
        recentClicks: allClicks.slice(0, 20).map((c) => ({
          clickedAt: c.clickedAt,
          referrer: c.referrer,
          country: c.country,
        })),
      });
    } catch (err) {
      console.error('hooks.stats.error', err);
      res.status(500).json({ error: 'Failed to load stats' });
    }
  },
];
