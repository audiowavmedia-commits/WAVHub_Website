/**
 * POST /api/admin/hooks
 * Create a new social hook (short trackable link).
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { socialHooks } from '@/server/db/schema';
import { requireAdmin } from '@/server/auth-middleware';

function generateCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let code = 'wv_';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const {
        title, targetUrl, platform, headline, body,
        imageUrl, utmSource, utmMedium, utmCampaign,
      } = req.body as {
        title?: string; targetUrl?: string; platform?: string;
        headline?: string; body?: string; imageUrl?: string;
        utmSource?: string; utmMedium?: string; utmCampaign?: string;
      };

      if (!title?.trim() || !targetUrl?.trim() || !platform?.trim()) {
        return res.status(400).json({ error: 'title, targetUrl, and platform are required' });
      }

      // Generate a unique code (retry on collision)
      let code = generateCode();
      let attempts = 0;
      while (attempts < 5) {
        const existing = await db
          .select({ id: socialHooks.id })
          .from(socialHooks)
          .where(require('drizzle-orm').eq(socialHooks.code, code))
          .limit(1);
        if (existing.length === 0) break;
        code = generateCode();
        attempts++;
      }

      const [inserted] = await db.insert(socialHooks).values({
        code,
        title: title.trim(),
        targetUrl: targetUrl.trim(),
        platform: platform.trim(),
        headline: headline?.trim() || null,
        body: body?.trim() || null,
        imageUrl: imageUrl?.trim() || null,
        utmSource: utmSource?.trim() || null,
        utmMedium: utmMedium?.trim() || null,
        utmCampaign: utmCampaign?.trim() || null,
        createdBy: 'admin',
      }).$returningId();

      const newHook = await db
        .select()
        .from(socialHooks)
        .where(require('drizzle-orm').eq(socialHooks.id, inserted.id))
        .limit(1);

      res.status(201).json({ ...newHook[0], clicks: 0 });
    } catch (err) {
      console.error('hooks.create.error', err);
      res.status(500).json({ error: 'Failed to create hook' });
    }
  },
];
