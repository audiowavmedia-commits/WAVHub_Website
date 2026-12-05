import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ error: 'Invalid subscriber ID' });

      const { active } = req.body as { active: boolean };
      if (typeof active !== 'boolean') return res.status(400).json({ error: 'active (boolean) is required' });

      await db.update(subscribers).set({ active }).where(eq(subscribers.id, id));
      res.json({ success: true, id, active });
    } catch (err) {
      console.error('subscribers.patch.error', err);
      res.status(500).json({ error: 'Failed to update subscriber' });
    }
  },
];
