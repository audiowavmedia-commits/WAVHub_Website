/**
 * GET /api/track/open/:campaignId/:token
 * Returns a 1×1 transparent GIF and logs the open event.
 * :token is the subscriber's unsubscribeToken (used as a stable per-subscriber ID).
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { emailOpenLog, subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';

// Minimal 1×1 transparent GIF (43 bytes)
const PIXEL = Buffer.from(
  'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  'base64',
);

export default async function handler(req: Request, res: Response) {
  try {
    const campaignId = parseInt(Array.isArray(req.params.campaignId) ? req.params.campaignId[0] : req.params.campaignId, 10);
    const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;

    if (!isNaN(campaignId) && token) {
      // Resolve subscriber email from token
      const [sub] = await db
        .select({ email: subscribers.email })
        .from(subscribers)
        .where(eq(subscribers.unsubscribeToken, token))
        .limit(1);

      if (sub) {
        await db.insert(emailOpenLog).values({
          campaignId,
          subscriberEmail: sub.email,
          userAgent: req.headers['user-agent'] ?? '',
        });
      }
    }
  } catch {
    // Never fail — always return the pixel
  }

  res.set({
    'Content-Type': 'image/gif',
    'Content-Length': PIXEL.length,
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    Expires: '0',
  });
  res.end(PIXEL);
}
