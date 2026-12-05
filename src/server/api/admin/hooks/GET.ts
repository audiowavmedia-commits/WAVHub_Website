/**
 * GET /api/admin/hooks
 * List all social hooks with click counts.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { socialHooks, hookClickLog } from '@/server/db/schema';
import { sql, desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(_req: Request, res: Response) {
    try {
      const hooks = await db
        .select()
        .from(socialHooks)
        .orderBy(desc(socialHooks.createdAt));

      const clickCounts = await db
        .select({
          hookId: hookClickLog.hookId,
          clicks: sql<number>`COUNT(*)`.as('clicks'),
        })
        .from(hookClickLog)
        .groupBy(hookClickLog.hookId);

      const clickMap: Record<number, number> = {};
      clickCounts.forEach((r) => { clickMap[r.hookId] = Number(r.clicks); });

      const result = hooks.map((h) => ({
        ...h,
        clicks: clickMap[h.id] ?? 0,
      }));

      res.json(result);
    } catch (err) {
      console.error('hooks.list.error', err);
      res.status(500).json({ error: 'Failed to list hooks' });
    }
  },
];
