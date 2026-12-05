/**
 * DELETE /api/admin/hooks/:id
 * Soft-delete (deactivate) a social hook.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { socialHooks } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const id = parseInt(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id, 10);
      if (isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

      await db.update(socialHooks).set({ active: false }).where(eq(socialHooks.id, id));
      res.json({ success: true });
    } catch (err) {
      console.error('hooks.delete.error', err);
      res.status(500).json({ error: 'Failed to delete hook' });
    }
  },
];
