import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { sendEmail } from '@/server/email';
import { randomBytes } from 'node:crypto';

function generateToken(): string {
  return randomBytes(32).toString('hex');
}

// ── Branded welcome email ─────────────────────────────────────────────────────
function buildWelcomeHtml(name: string, unsubscribeUrl: string): string {
  const firstName = name.split(' ')[0];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to WAVHub Insights</title>
</head>
<body style="margin:0;padding:0;background:#111111;font-family:'Inter',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#111111;padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:#111111;padding:32px 40px 24px;border-bottom:2px solid #f5c518;">
            <span style="font-size:28px;font-weight:900;color:#f5c518;letter-spacing:-1px;">WAV</span><span style="font-size:28px;font-weight:900;color:#ffffff;letter-spacing:-1px;">Hub</span>
            <p style="margin:4px 0 0;color:#888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Transit Audio Advertising</p>
          </td>
        </tr>

        <!-- Hero band -->
        <tr>
          <td style="background:#f5c518;padding:28px 40px;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#111;">You're in.</p>
            <h1 style="margin:8px 0 0;font-size:30px;font-weight:900;color:#111;line-height:1.2;">Welcome to WAVHub Insights, ${firstName}.</h1>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#1a1a1a;padding:36px 40px;">
            <p style="margin:0 0 20px;color:#cccccc;font-size:16px;line-height:1.75;">
              You'll now receive our latest thinking on programmatic audio, transit advertising, and the future of in-environment media — straight to your inbox.
            </p>
            <p style="margin:0 0 28px;color:#888;font-size:14px;line-height:1.7;">
              Here's what to expect from WAVHub Insights:
            </p>

            <!-- Feature list -->
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                ['Platform updates', 'First to know about new WAVNetwork AOS™ features and capabilities.'],
                ['Industry intelligence', 'Data-driven perspectives on programmatic audio and transit media.'],
                ['Case studies', 'Real results from campaigns running across the transit network.'],
              ].map(([title, desc]) => `
              <tr>
                <td style="padding:0 0 20px;">
                  <table cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="width:28px;vertical-align:top;padding-top:2px;">
                        <div style="width:8px;height:8px;background:#f5c518;margin-top:5px;"></div>
                      </td>
                      <td>
                        <p style="margin:0;font-size:14px;font-weight:700;color:#ffffff;">${title}</p>
                        <p style="margin:4px 0 0;font-size:13px;color:#888;line-height:1.6;">${desc}</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>`).join('')}
            </table>

            <!-- CTA -->
            <table cellpadding="0" cellspacing="0" style="margin-top:12px;">
              <tr>
                <td>
                  <a href="https://wavhub.global/blog" style="display:inline-block;background:#f5c518;color:#111111;font-weight:700;font-size:13px;letter-spacing:1px;text-transform:uppercase;padding:14px 32px;text-decoration:none;">
                    Read the Latest Insights →
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Divider -->
        <tr><td style="background:#1a1a1a;padding:0 40px;"><div style="height:1px;background:#2a2a2a;"></div></td></tr>

        <!-- About WAVHub -->
        <tr>
          <td style="background:#1a1a1a;padding:28px 40px 36px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#555;">About WAVHub</p>
            <p style="margin:0;color:#666;font-size:13px;line-height:1.7;">
              WAVHub is a programmatic audio advertising platform — connecting brands to commuters across transit hubs, retail environments, and public spaces through data-driven audio campaigns.
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0a0a0a;padding:24px 40px;border-top:1px solid #1e1e1e;">
            <p style="margin:0 0 8px;color:#444;font-size:12px;line-height:1.6;">
              You're receiving this because you subscribed to WAVHub Insights at <a href="https://wavhub.global" style="color:#666;text-decoration:none;">wavhub.global</a>.
            </p>
            <p style="margin:0;color:#333;font-size:12px;">
              <a href="${unsubscribeUrl}" style="color:#555;text-decoration:underline;">Unsubscribe</a>
              &nbsp;·&nbsp; WAVHub · wavhub.global
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`.trim();
}

export default async function handler(req: Request, res: Response) {
  try {
    const { name, email } = req.body as { name?: string; email?: string };

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const token = generateToken();

    // Check for existing subscriber
    const existing = await db
      .select()
      .from(subscribers)
      .where(eq(subscribers.email, normalizedEmail))
      .limit(1);

    if (existing.length > 0) {
      if (existing[0].active) {
        return res.status(409).json({ error: 'This email is already subscribed' });
      }
      // Re-activate with a fresh token
      await db
        .update(subscribers)
        .set({ active: true, name: name.trim(), unsubscribeToken: token })
        .where(eq(subscribers.email, normalizedEmail));
    } else {
      await db.insert(subscribers).values({
        name: name.trim(),
        email: normalizedEmail,
        source: 'website',
        active: true,
        unsubscribeToken: token,
      });
    }

    // Send welcome email (non-blocking — don't fail the subscription if email fails)
    const unsubscribeUrl = `https://wavhub.global/unsubscribe?token=${token}`;
    sendEmail({
      to: normalizedEmail,
      subject: 'Welcome to WAVHub Insights',
      html: buildWelcomeHtml(name.trim(), unsubscribeUrl),
      fromName: 'WAVHub Insights',
    }).catch((err) => {
      console.error('welcome-email.send.error', err);
    });

    res.status(201).json({ success: true, message: 'Subscribed successfully' });
  } catch (err) {
    console.error('subscribers.create.error', err);
    res.status(500).json({ error: 'Failed to subscribe' });
  }
}
