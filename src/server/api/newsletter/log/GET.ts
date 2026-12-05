import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { newsletterLog } from '@/server/db/schema';
import { desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(_req: Request, res: Response) {
    try {
      const rows = await db
        .select()
        .from(newsletterLog)
        .orderBy(desc(newsletterLog.sentAt));
      res.json({ log: rows });
    } catch (err) {
      console.error('newsletter.log.error', err);
      res.status(500).json({ error: 'Failed to fetch newsletter log' });
    }
  },
];
