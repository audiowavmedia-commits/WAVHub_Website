import type { Request, Response } from 'express';
import { sendEmail } from '@/server/email';

// All contact inquiries route to a single address
const CONTACT_RECIPIENT = 'inquire@wav.global';

export default async function handler(req: Request, res: Response) {
  const { name, email, company, subject, message, inquiryType } = req.body as {
    name?: string;
    email?: string;
    company?: string;
    subject?: string;
    message?: string;
    inquiryType?: string;
  };

  // Basic validation
  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    res.status(400).json({ error: 'Missing required fields: name, email, subject, message.' });
    return;
  }

  const recipient = CONTACT_RECIPIENT;

  const companyLine = company?.trim() ? `<tr><td style="padding:4px 0;color:#888;font-size:13px;">Company</td><td style="padding:4px 0 4px 16px;font-size:13px;">${company.trim()}</td></tr>` : '';

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;max-width:600px;">
        <!-- Header -->
        <tr>
          <td style="background:#111111;padding:24px 32px;">
            <span style="color:#f5c518;font-size:20px;font-weight:700;letter-spacing:1px;">WAVHub</span>
            <span style="color:rgba(255,255,255,0.4);font-size:13px;margin-left:12px;">New Contact Inquiry</span>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:32px;">
            <h2 style="margin:0 0 20px;font-size:18px;color:#111;">New message from wavhub.global</h2>
            <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:4px 0;color:#888;font-size:13px;">From</td><td style="padding:4px 0 4px 16px;font-size:13px;font-weight:600;">${name.trim()}</td></tr>
              <tr><td style="padding:4px 0;color:#888;font-size:13px;">Email</td><td style="padding:4px 0 4px 16px;font-size:13px;"><a href="mailto:${email.trim()}" style="color:#1848f5;">${email.trim()}</a></td></tr>
              ${companyLine}
              <tr><td style="padding:4px 0;color:#888;font-size:13px;">Subject</td><td style="padding:4px 0 4px 16px;font-size:13px;">${subject.trim()}</td></tr>
              <tr><td style="padding:4px 0;color:#888;font-size:13px;">Type</td><td style="padding:4px 0 4px 16px;font-size:13px;">${inquiryType === 'business' ? 'Business &amp; Partnerships' : 'General Inquiry'}</td></tr>
            </table>
            <hr style="border:none;border-top:1px solid #eee;margin:24px 0;">
            <h3 style="margin:0 0 12px;font-size:14px;color:#888;text-transform:uppercase;letter-spacing:1px;">Message</h3>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#333;white-space:pre-wrap;">${message.trim()}</p>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#f9f9f9;padding:16px 32px;border-top:1px solid #eee;">
            <p style="margin:0;font-size:12px;color:#aaa;">Sent via the contact form at <a href="https://wavhub.global/contact-us" style="color:#1848f5;">wavhub.global/contact-us</a></p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = `New WAVHub contact inquiry\n\nFrom: ${name.trim()}\nEmail: ${email.trim()}${company?.trim() ? `\nCompany: ${company.trim()}` : ''}\nSubject: ${subject.trim()}\nType: ${inquiryType === 'business' ? 'Business & Partnerships' : 'General Inquiry'}\n\nMessage:\n${message.trim()}`;

  try {
    await sendEmail({
      to: recipient,
      replyTo: email.trim(),
      subject: `[WAVHub Contact] ${subject.trim()} — ${name.trim()}`,
      html,
      text,
      fromName: 'WAVHub Website',
      sameDomainFallback: true,
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact form email error', err);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
}
