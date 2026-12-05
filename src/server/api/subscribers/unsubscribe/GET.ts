import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const { token } = req.query as { token?: string };

    if (!token || typeof token !== 'string' || token.length < 32) {
      return res.status(400).json({ error: 'Invalid unsubscribe token' });
    }

    const found = await db
      .select()
      .from(subscribers)
      .where(eq(subscribers.unsubscribeToken, token))
      .limit(1);

    if (found.length === 0) {
      return res.status(404).json({ error: 'Token not found' });
    }

    const sub = found[0];

    if (!sub.active) {
      return res.json({ success: true, alreadyUnsubscribed: true, email: sub.email });
    }

    await db
      .update(subscribers)
      .set({ active: false })
      .where(eq(subscribers.unsubscribeToken, token));

    res.json({ success: true, alreadyUnsubscribed: false, email: sub.email });
  } catch (err) {
    console.error('unsubscribe.error', err);
    res.status(500).json({ error: 'Failed to process unsubscribe request' });
  }
}
