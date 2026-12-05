/**
 * GET /api/track/click/:campaignId/:token
 * Logs the click event then redirects to the target URL.
 * Query param: url (the destination)
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { emailClickLog, subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  const campaignId = parseInt(Array.isArray(req.params.campaignId) ? req.params.campaignId[0] : req.params.campaignId, 10);
  const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token;
  const urlParam = req.query.url;
  let targetUrl = '/';
  if (typeof urlParam === 'string') {
    targetUrl = urlParam;
  } else if (Array.isArray(urlParam) && urlParam.length > 0 && typeof urlParam[0] === 'string') {
    targetUrl = urlParam[0];
  }

  try {
    if (!isNaN(campaignId) && token) {
      const [sub] = await db
        .select({ email: subscribers.email })
        .from(subscribers)
        .where(eq(subscribers.unsubscribeToken, token))
        .limit(1);

      if (sub) {
        await db.insert(emailClickLog).values({
          campaignId,
          subscriberEmail: sub.email,
          url: targetUrl,
        });
      }
    }
  } catch {
    // Never fail — always redirect
  }

  // Basic URL validation — only allow http/https destinations
  let destination = '/';
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      destination = targetUrl;
    }
  } catch {
    destination = '/';
  }

  res.redirect(302, destination);
}
