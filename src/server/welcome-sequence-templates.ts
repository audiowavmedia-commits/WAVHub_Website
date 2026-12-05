/**
 * WAVHub Welcome Sequence — Day 3 & Day 7 email templates
 * ─────────────────────────────────────────────────────────
 * All styles are inline for email client compatibility.
 */

// ── Palette (matches newsletter-template.ts) ─────────────────────────────────
const DARK       = '#111111';
const GOLD       = '#f5c518';
const TEXT       = '#1a1a1a';
const TEXT_SEC   = '#555555';
const TEXT_MUTED = '#999999';
const OUTER_BG   = '#f0ede8';
const CARD_BG    = '#ffffff';
const BORDER     = '#e8e4de';

function escHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayShort(): string {
  return new Date()
    .toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    .toUpperCase();
}

function currentYear(): number {
  return new Date().getFullYear();
}

interface BaseData {
  name: string;
  email: string;
  unsubscribeUrl: string;
  siteUrl: string;
}

// ── Shared shell ─────────────────────────────────────────────────────────────
function shell({
  previewText,
  kicker,
  title,
  titleFontSize,
  body,
  ctaHref,
  ctaLabel,
  unsubscribeUrl,
  siteUrl,
}: {
  previewText: string;
  kicker: string;
  title: string;
  titleFontSize: number;
  body: string;
  ctaHref: string;
  ctaLabel: string;
  unsubscribeUrl: string;
  siteUrl: string;
}): string {
  const site    = siteUrl.replace(/\/$/, '');
  const blogUrl = `${site}/blog`;
  const privUrl = `${site}/privacy`;
  const year    = currentYear();
  const today   = todayShort();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${OUTER_BG};font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">

  <!-- Preview text -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;color:${OUTER_BG};line-height:1px;">
    ${escHtml(previewText.slice(0, 140))}&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${OUTER_BG};padding:40px 16px 56px;">
    <tr><td align="center">

      <table width="600" cellpadding="0" cellspacing="0" border="0"
             style="max-width:600px;width:100%;background:${CARD_BG};border:1px solid ${BORDER};border-radius:2px;overflow:hidden;">

        <!-- DARK HEADER -->
        <tr>
          <td style="background:${DARK};padding:22px 36px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="vertical-align:middle;">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="vertical-align:middle;">
                        <img src="${site}/assets/WAVhub%20transparent.png"
                             alt="WAVHub" width="38" height="38"
                             style="display:block;width:38px;height:38px;border-radius:4px;border:0;" />
                      </td>
                      <td style="padding-left:12px;vertical-align:middle;">
                        <span style="font-size:13px;font-weight:800;letter-spacing:4px;color:#ffffff;font-family:Arial,sans-serif;text-transform:uppercase;line-height:1;">INSIGHTS</span>
                      </td>
                    </tr>
                  </table>
                </td>
                <td style="vertical-align:middle;text-align:right;">
                  <span style="font-size:10px;font-weight:600;letter-spacing:1.5px;color:rgba(255,255,255,0.45);font-family:Arial,sans-serif;text-transform:uppercase;">${escHtml(today)}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- GOLD BAR -->
        <tr>
          <td style="padding:0;line-height:0;">
            <div style="height:3px;background:${GOLD};font-size:0;line-height:0;">&nbsp;</div>
          </td>
        </tr>

        <!-- KICKER -->
        <tr>
          <td style="padding:32px 36px 0;">
            <span style="display:inline-block;font-size:9px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${DARK};font-family:Arial,sans-serif;border-bottom:2px solid ${GOLD};padding-bottom:4px;">
              ${escHtml(kicker)}
            </span>
          </td>
        </tr>

        <!-- TITLE -->
        <tr>
          <td style="padding:18px 36px 0;">
            <h1 style="margin:0;font-size:${titleFontSize}px;font-weight:900;color:${TEXT};line-height:1.3;font-family:Georgia,'Times New Roman',serif;letter-spacing:-0.3px;word-break:break-word;">
              ${escHtml(title)}
            </h1>
          </td>
        </tr>

        <!-- THIN RULE -->
        <tr>
          <td style="padding:20px 36px 0;">
            <div style="height:1px;background:${BORDER};font-size:0;line-height:0;">&nbsp;</div>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="padding:28px 36px 0;">
            ${body}
          </td>
        </tr>

        <!-- CTA BUTTON -->
        <tr>
          <td style="padding:28px 36px 0;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="background:${GOLD};border-radius:2px;">
                  <a href="${escHtml(ctaHref)}"
                     target="_blank"
                     rel="noopener noreferrer"
                     style="display:inline-block;padding:14px 32px;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:${DARK};text-decoration:none;font-family:Arial,sans-serif;">
                    ${escHtml(ctaLabel)} &rarr;
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ABOUT WAVHUB -->
        <tr>
          <td style="padding:32px 36px 0;">
            <div style="height:1px;background:${BORDER};margin-bottom:24px;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0 0 6px;font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${TEXT_MUTED};font-family:Arial,sans-serif;">About WAVHub</p>
            <p style="margin:0;color:${TEXT_SEC};font-size:13px;line-height:1.8;font-family:Arial,sans-serif;">
              WAVHub is a programmatic audio advertising platform &mdash; connecting brands to commuters across transit hubs, retail environments, and public spaces through data-driven audio campaigns.
            </p>
          </td>
        </tr>

        <!-- DARK FOOTER -->
        <tr>
          <td style="background:${DARK};padding:24px 36px 28px;margin-top:32px;">
            <div style="height:2px;background:${GOLD};margin-bottom:20px;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0 0 10px;color:rgba(255,255,255,0.4);font-size:11px;line-height:1.7;font-family:Arial,sans-serif;">
              You&rsquo;re receiving WAVHub Insights because you subscribed at
              <a href="${site}" style="color:rgba(255,255,255,0.7);text-decoration:underline;font-weight:600;">wavhub.global</a>.
            </p>
            <p style="margin:0;font-size:11px;font-family:Arial,sans-serif;">
              <a href="${escHtml(unsubscribeUrl)}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">Unsubscribe</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <a href="${privUrl}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">Privacy Policy</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <a href="${blogUrl}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">All Insights</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <span style="color:rgba(255,255,255,0.25);">&copy; ${year} WAVHub</span>
            </p>
          </td>
        </tr>

      </table>

    </td></tr>
  </table>
</body>
</html>`.trim();
}

// ── Paragraph helper ─────────────────────────────────────────────────────────
function p(text: string): string {
  return `<p style="margin:0 0 18px;font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;">${text}</p>`;
}

function h3(text: string): string {
  return `<h3 style="margin:24px 0 10px;font-size:16px;font-weight:800;color:${TEXT};font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:0.5px;">${escHtml(text)}</h3>`;
}

function bullet(items: string[]): string {
  const lis = items
    .map((item) => `<li style="font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;margin-bottom:8px;">${item}</li>`)
    .join('');
  return `<ul style="margin:0 0 18px;padding:0 0 0 20px;list-style:disc;">${lis}</ul>`;
}

// ── Day 3: Explore WAVNetwork AOS™ ───────────────────────────────────────────
export function buildDay3Html(data: BaseData): string {
  const site      = data.siteUrl.replace(/\/$/, '');
  const firstName = data.name.split(' ')[0] || 'there';

  const body = [
    p(`Hi ${escHtml(firstName)},`),
    p(`A few days ago you joined WAVHub Insights &mdash; welcome again. We wanted to share a quick look at the technology that powers everything we do.`),
    h3('WAVNetwork AOS™ — Audio Operating System'),
    p(`WAVNetwork AOS&trade; is our proprietary programmatic audio platform. It&rsquo;s what lets brands reach commuters and shoppers at the exact moment they&rsquo;re in a physical space &mdash; transit terminals, retail aisles, waiting areas &mdash; with precision-targeted audio.`),
    bullet([
      '<strong style="font-weight:700;">Real-time targeting</strong> — serve audio ads based on time, location, and audience context',
      '<strong style="font-weight:700;">Programmatic buying</strong> — automated campaign management with live performance data',
      '<strong style="font-weight:700;">Compliance-ready</strong> — built-in content moderation and broadcast standards via WAVMerlaud',
      '<strong style="font-weight:700;">Measurable reach</strong> — impression tracking across every venue in the network',
    ]),
    p(`Whether you&rsquo;re a brand looking to reach Filipino commuters or a venue operator wanting to monetise your audio environment, WAVNetwork AOS&trade; is the infrastructure behind it all.`),
    p(`Explore the platform and see how it fits your goals.`),
  ].join('\n');

  return shell({
    previewText: `Discover WAVNetwork AOS™ — the programmatic audio platform powering WAVHub's transit network.`,
    kicker: 'Platform Deep Dive',
    title: 'Meet the technology behind WAVHub.',
    titleFontSize: 26,
    body,
    ctaHref: `${site}/wavnetwork-aos`,
    ctaLabel: 'Explore WAVNetwork AOS™',
    unsubscribeUrl: data.unsubscribeUrl,
    siteUrl: data.siteUrl,
  });
}

export function buildDay3Subject(): string {
  return 'WAVHub: The platform powering programmatic audio';
}

// ── Day 7: Make your brand heard — contact CTA ───────────────────────────────
export function buildDay7Html(data: BaseData): string {
  const site      = data.siteUrl.replace(/\/$/, '');
  const firstName = data.name.split(' ')[0] || 'there';

  const body = [
    p(`Hi ${escHtml(firstName)},`),
    p(`It&rsquo;s been a week since you joined WAVHub Insights. We hope the content has been useful. Today we want to talk about what audio advertising can actually do for your brand.`),
    h3('Why audio in physical spaces works'),
    p(`Unlike digital display or social ads, in-environment audio reaches people when they&rsquo;re already in motion &mdash; at a transit terminal, inside a retail store, or waiting in a public space. There&rsquo;s no scroll-past, no ad blocker, and no competing screen.`),
    bullet([
      'Commuters at PITX and major transit hubs hear your message during dwell time',
      'Retail audio influences purchase decisions at the point of sale',
      'Programmatic delivery means your budget goes to the right moments, not wasted impressions',
      'WAVHub&rsquo;s network spans the highest-footfall physical environments',
    ]),
    h3('Ready to run a campaign?'),
    p(`Our team works with brands of all sizes &mdash; from national FMCG launches to targeted local activations. If you&rsquo;re curious about what a WAVHub campaign could look like for your brand, we&rsquo;d love to talk.`),
    p(`Reach out and let&rsquo;s explore what&rsquo;s possible.`),
  ].join('\n');

  return shell({
    previewText: `Make your brand heard where it matters — WAVHub's transit audio network reaches millions of Filipino commuters.`,
    kicker: 'Advertise with WAVHub',
    title: 'Make your brand heard where it matters.',
    titleFontSize: 26,
    body,
    ctaHref: `${site}/contact-us`,
    ctaLabel: 'Get in touch',
    unsubscribeUrl: data.unsubscribeUrl,
    siteUrl: data.siteUrl,
  });
}

export function buildDay7Subject(): string {
  return 'WAVHub: Make your brand heard where it matters';
}
