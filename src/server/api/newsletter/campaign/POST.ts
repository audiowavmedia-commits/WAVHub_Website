/**
 * POST /api/newsletter/campaign
 * Send a standalone email marketing campaign to all active subscribers.
 * Supports plain-text/HTML body and file attachments (PDFs, images).
 *
 * Body (JSON):
 *   subject       string   required
 *   previewText   string   optional
 *   body          string   required  — plain text or HTML
 *   testEmail     string   optional  — if present, sends ONLY to this address (test mode)
 *   attachments   Array    optional  — [{ filename, contentType, data (base64) }]
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers, newsletterLog } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { sendEmail, type EmailAttachment } from '@/server/email';
import { requireAdmin } from '@/server/auth-middleware';

interface AttachmentInput {
  filename: string;
  contentType?: string;
  data: string; // raw base64 (no data: prefix)
}

function buildCampaignHtml(opts: {
  subject: string;
  previewText?: string;
  body: string;
  unsubscribeUrl: string;
  siteUrl: string;
}): string {
  const { subject, previewText, body, unsubscribeUrl, siteUrl } = opts;

  // Detect if body is already HTML (contains tags); otherwise wrap in <p> blocks
  const isHtml = /<[a-z][\s\S]*>/i.test(body);
  const bodyHtml = isHtml
    ? body
    : body
        .split(/\n\n+/)
        .map((para) => `<p style="margin:0 0 16px 0;">${para.replace(/\n/g, '<br/>')}</p>`)
        .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>${subject}</title>
  ${previewText ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${previewText}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>` : ''}
</head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:Inter,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111111;border-radius:12px;overflow:hidden;border:1px solid #222;">

        <!-- Header -->
        <tr>
          <td style="padding:28px 32px 20px;border-bottom:1px solid #1e1e1e;">
            <img src="${siteUrl}/assets/wavhub-logo-2026.png" alt="WAVHub" height="36" style="display:block;height:36px;width:auto;"/>
          </td>
        </tr>

        <!-- Gold accent bar -->
        <tr><td style="height:3px;background:linear-gradient(90deg,#f5c518,#b6f518);"></td></tr>

        <!-- Body -->
        <tr>
          <td style="padding:32px 32px 24px;color:rgba(255,255,255,0.85);font-size:15px;line-height:1.75;">
            ${bodyHtml}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px 28px;border-top:1px solid #1e1e1e;">
            <p style="margin:0 0 8px;font-size:12px;color:#555;">
              You're receiving this because you subscribed to WAVHub Insights.
            </p>
            <p style="margin:0;font-size:12px;">
              <a href="${unsubscribeUrl}" style="color:#f5c518;text-decoration:none;">Unsubscribe</a>
              &nbsp;·&nbsp;
              <a href="${siteUrl}" style="color:#555;text-decoration:none;">wavhub.global</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const {
        subject,
        previewText,
        body,
        testEmail,
        attachments: rawAttachments,
      } = req.body as {
        subject?: string;
        previewText?: string;
        body?: string;
        testEmail?: string;
        attachments?: AttachmentInput[];
      };

      if (!subject?.trim() || !body?.trim()) {
        return res.status(400).json({ error: 'subject and body are required' });
      }

      // Build attachment objects for the email gateway
      const attachments: EmailAttachment[] = (rawAttachments ?? [])
        .filter((a) => a.filename && a.data)
        .map((a) => ({
          filename: a.filename,
          content: Buffer.from(a.data, 'base64'),
          contentType: a.contentType || 'application/octet-stream',
        }));

      const siteUrl = `${req.protocol}://${req.hostname}`;

      // ── Test mode: send only to testEmail ───────────────────────────────────
      if (testEmail?.trim()) {
        const html = buildCampaignHtml({
          subject,
          previewText,
          body,
          unsubscribeUrl: `${siteUrl}/unsubscribe`,
          siteUrl,
        });
        await sendEmail({
          to: testEmail.trim(),
          subject: `[TEST] ${subject}`,
          html,
          fromName: 'WAVHub Insights',
          attachments: attachments.length > 0 ? attachments : undefined,
        });
        return res.json({ success: true, message: `Test sent to ${testEmail}` });
      }

      // ── Blast mode: send to all active subscribers ───────────────────────────
      const activeSubscribers = await db
        .select()
        .from(subscribers)
        .where(eq(subscribers.active, true));

      if (activeSubscribers.length === 0) {
        return res.json({ success: true, sent: 0, total: 0, message: 'No active subscribers' });
      }

      // Insert log entry first to get campaignId for tracking
      const [logEntry] = await db.insert(newsletterLog).values({
        blogSlug: `campaign-${Date.now()}`,
        blogTitle: subject,
        recipientCount: 0,
        sentBy: 'admin',
      }).$returningId();
      const campaignId = logEntry?.id;

      let sent = 0;
      const errors: string[] = [];

      for (const sub of activeSubscribers) {
        try {
          const token = sub.unsubscribeToken ?? '';
          const unsubscribeUrl = `${siteUrl}/unsubscribe?token=${token}`;

          // Inject tracking pixel into campaign HTML
          const pixelTag = campaignId && token
            ? `<img src="${siteUrl}/api/track/open/${campaignId}/${token}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;" />`
            : '';

          const html = buildCampaignHtml({ subject, previewText, body, unsubscribeUrl, siteUrl }) + pixelTag;

          await sendEmail({
            to: sub.email,
            subject,
            html,
            fromName: 'WAVHub Insights',
            attachments: attachments.length > 0 ? attachments : undefined,
          });
          sent++;
        } catch (err) {
          errors.push(`${sub.email}: ${err instanceof Error ? err.message : String(err)}`);
        }
      }

      // Update recipient count
      if (campaignId) {
        await db.update(newsletterLog)
          .set({ recipientCount: sent })
          .where(eq(newsletterLog.id, campaignId));
      }

      return res.json({
        success: true,
        sent,
        total: activeSubscribers.length,
        errors: errors.length > 0 ? errors : undefined,
      });
    } catch (err) {
      console.error('newsletter.campaign.error', err);
      return res.status(500).json({ error: 'Failed to send campaign' });
    }
  },
];
