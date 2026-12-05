/**
 * POST /api/admin/subscribers
 * Manually add a single subscriber from the admin dashboard
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const { name, email } = req.body as { name?: string; email?: string };

      if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email address' });
      }

      const existing = await db
        .select()
        .from(subscribers)
        .where(eq(subscribers.email, email.toLowerCase().trim()))
        .limit(1);

      if (existing.length > 0) {
        if (existing[0].active) {
          return res.status(409).json({ error: 'This email is already subscribed' });
        }
        await db
          .update(subscribers)
          .set({ active: true, name: name.trim() })
          .where(eq(subscribers.email, email.toLowerCase().trim()));
        return res.json({ success: true, message: 'Subscriber reactivated' });
      }

      await db.insert(subscribers).values({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        source: 'admin',
        active: true,
      });

      res.status(201).json({ success: true, message: 'Subscriber added' });
    } catch (err) {
      console.error('admin.subscribers.add.error', err);
      res.status(500).json({ error: 'Failed to add subscriber' });
    }
  },
];
