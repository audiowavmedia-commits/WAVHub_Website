import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { desc } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(_req: Request, res: Response) {
    try {
      const rows = await db
        .select()
        .from(subscribers)
        .orderBy(desc(subscribers.subscribedAt));
      res.json({ subscribers: rows });
    } catch (err) {
      console.error('subscribers.list.error', err);
      res.status(500).json({ error: 'Failed to fetch subscribers' });
    }
  },
];
