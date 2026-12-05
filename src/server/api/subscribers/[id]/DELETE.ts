import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const idParam = req.params.id;
      if (typeof idParam !== 'string') return res.status(400).json({ error: 'Invalid subscriber ID' });
      const id = parseInt(idParam, 10);
      if (isNaN(id)) return res.status(400).json({ error: 'Invalid subscriber ID' });

      await db.delete(subscribers).where(eq(subscribers.id, id));
      res.json({ success: true });
    } catch (err) {
      console.error('subscribers.delete.error', err);
      res.status(500).json({ error: 'Failed to delete subscriber' });
    }
  },
];
