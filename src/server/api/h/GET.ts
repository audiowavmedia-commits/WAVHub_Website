/**
 * GET /h/:code
 * Public short-link redirect. Logs the click then redirects to the target URL.
 * UTM params are appended automatically if configured on the hook.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { socialHooks, hookClickLog } from '@/server/db/schema';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  const code = req.params.code as string;

  try {
    const [hook] = await db
      .select()
      .from(socialHooks)
      .where(eq(socialHooks.code, code))
      .limit(1);

    if (!hook || !hook.active) {
      return res.redirect(302, '/');
    }

    // Log the click (fire-and-forget — don't await to keep redirect fast)
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim()
      ?? req.socket.remoteAddress
      ?? '';

    db.insert(hookClickLog).values({
      hookId: hook.id,
      referrer: req.headers.referer ?? req.headers.referrer as string ?? null,
      userAgent: req.headers['user-agent'] ?? null,
      ip: ip.slice(0, 64),
    }).catch(() => { /* silent */ });

    // Build destination URL with UTM params
    let destination = hook.targetUrl;
    try {
      const url = new URL(destination);
      if (hook.utmSource) url.searchParams.set('utm_source', hook.utmSource);
      if (hook.utmMedium) url.searchParams.set('utm_medium', hook.utmMedium);
      if (hook.utmCampaign) url.searchParams.set('utm_campaign', hook.utmCampaign);
      destination = url.toString();
    } catch {
      // If URL parsing fails, use raw targetUrl
    }

    return res.redirect(302, destination);
  } catch (err) {
    console.error('hook.redirect.error', err);
    return res.redirect(302, '/');
  }
}
