/**
 * WAVHub newsletter HTML email template — Retail Editorial Edition
 * ─────────────────────────────────────────────────────────────────────────────
 * Layout (top → bottom):
 *   1. Dark header band  — WAVHub W mark + "INSIGHTS" wordmark + date
 *   2. Gold accent bar   — 3 px solid gold rule
 *   3. Category kicker   — small-caps label (e.g. "Retail Technology")
 *   4. Article title     — large bold serif
 *   5. Meta row          — author · reading time · publish date
 *   6. Thin rule
 *   7. Full article body — complete blog content rendered inline
 *   8. "Read on website" — inline text link at end of article
 *   9. Tags (optional)
 *  10. About WAVHub      — one-liner brand blurb
 *  11. Footer band       — dark, unsubscribe / privacy / all insights
 */

export interface NewsletterTemplateData {
  title: string;
  excerpt: string;
  /** Full markdown content — rendered inline in the email */
  content: string;
  slug: string;
  author: string;
  category: string;
  publishedAt: string;
  tags?: string[];
  /** Per-recipient unsubscribe URL (includes token) */
  unsubscribeUrl: string;
  /** Optional preview text shown in inbox before open */
  previewText?: string;
  /** Optional custom subject override */
  customSubject?: string;
  /** Base URL of the site — e.g. "https://wavhub.global" */
  siteUrl: string;
  /** For open/click tracking — the newsletter_log.id of this send */
  campaignId?: number;
  /** For open/click tracking — the subscriber's unsubscribeToken */
  subscriberToken?: string;
}

export function buildNewsletterSubject(
  data: Pick<NewsletterTemplateData, 'title' | 'customSubject'>,
): string {
  return data.customSubject?.trim() || `WAVHub Insights: ${data.title}`;
}

// ── Palette ──────────────────────────────────────────────────────────────────
const OUTER_BG   = '#f0ede8';
const CARD_BG    = '#ffffff';
const DARK       = '#111111';
const GOLD       = '#f5c518';
const TEXT       = '#1a1a1a';
const TEXT_SEC   = '#555555';
const TEXT_MUTED = '#999999';
const BORDER     = '#e8e4de';

function escHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(iso: string): string {
  try {
    return new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''))
      .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return iso;
  }
}

function readingTime(content: string): number {
  return Math.max(1, Math.round((content || '').split(/\s+/).filter(Boolean).length / 200));
}

/** Process inline markdown: bold, italic, inline code, links, images */
function inlineMarkdown(text: string, siteUrl: string): string {
  // Inline image: ![alt](url)
  let out = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
    const fullSrc = src.startsWith('http') ? src : `${siteUrl}${src}`;
    return `<img src="${escHtml(fullSrc)}" alt="${escHtml(alt)}" style="max-width:100%;height:auto;vertical-align:middle;" />`;
  });
  // Link: [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, linkText, href) => {
    const fullHref = href.startsWith('http') ? href : `${siteUrl}${href}`;
    return `<a href="${escHtml(fullHref)}" style="color:${DARK};font-weight:600;text-decoration:underline;">${escHtml(linkText)}</a>`;
  });
  // Bold+italic: ***text***
  out = out.replace(/\*\*\*(.+?)\*\*\*/g, (_m, t) => `<strong><em>${escHtml(t)}</em></strong>`);
  // Bold: **text**
  out = out.replace(/\*\*(.+?)\*\*/g, (_m, t) => `<strong style="font-weight:700;color:${TEXT};">${escHtml(t)}</strong>`);
  // Italic: *text*
  out = out.replace(/\*([^*]+)\*/g, (_m, t) => `<em style="font-style:italic;">${escHtml(t)}</em>`);
  // Italic: _text_
  out = out.replace(/_([^_]+)_/g, (_m, t) => `<em style="font-style:italic;">${escHtml(t)}</em>`);
  // Inline code: `code`
  out = out.replace(/`([^`]+)`/g, (_m, t) => `<code style="font-family:'Courier New',Courier,monospace;font-size:12px;background:#f5f5f0;border:1px solid ${BORDER};padding:1px 5px;border-radius:2px;color:#333;">${escHtml(t)}</code>`);
  return out;
}

/**
 * Convert Markdown to email-safe inline-styled HTML.
 * Handles headings, bold, italic, inline code, code blocks,
 * blockquotes, lists, horizontal rules, images, links, paragraphs.
 * All styles are inline for email client compatibility.
 */
function markdownToEmailHtml(md: string, siteUrl: string): string {
  if (!md || !md.trim()) return '';

  const lines = md.split('\n');
  const out: string[] = [];
  let i = 0;

  function isSpecialBlock(line: string): boolean {
    return /^:::(chart|bar|pie|line|image)/.test(line.trim());
  }

  while (i < lines.length) {
    const line = lines[i];

    // Skip WAVHub chart/image syntax blocks
    if (isSpecialBlock(line)) {
      while (i < lines.length && !lines[i].trim().startsWith(':::end')) i++;
      i++;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(escHtml(lines[i]));
        i++;
      }
      i++;
      out.push(
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;">` +
        `<tr><td style="background:#f5f5f0;border:1px solid ${BORDER};border-left:3px solid ${GOLD};padding:16px 20px;border-radius:2px;">` +
        `<pre style="margin:0;font-family:'Courier New',Courier,monospace;font-size:12px;line-height:1.7;color:#333;white-space:pre-wrap;word-break:break-word;">${codeLines.join('\n')}</pre>` +
        `</td></tr></table>`
      );
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().replace(/^> /, ''));
        i++;
      }
      const quoteHtml = quoteLines.map((l) => inlineMarkdown(l, siteUrl)).join('<br />');
      out.push(
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;">` +
        `<tr><td style="border-left:4px solid ${GOLD};padding:12px 20px;background:#fafaf8;">` +
        `<p style="margin:0;font-size:15px;line-height:1.8;color:${TEXT_SEC};font-family:Georgia,'Times New Roman',serif;font-style:italic;">${quoteHtml}</p>` +
        `</td></tr></table>`
      );
      continue;
    }

    // Unordered list
    if (/^[-*+] /.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+] /.test(lines[i].trim())) {
        items.push(inlineMarkdown(lines[i].trim().replace(/^[-*+] /, ''), siteUrl));
        i++;
      }
      const liHtml = items
        .map((item) => `<li style="font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;margin-bottom:8px;">${item}</li>`)
        .join('');
      out.push(
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0;">` +
        `<tr><td style="padding:0 0 0 8px;">` +
        `<ul style="margin:0;padding:0 0 0 20px;list-style:disc;">${liHtml}</ul>` +
        `</td></tr></table>`
      );
      continue;
    }

    // Ordered list
    if (/^\d+\. /.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) {
        items.push(inlineMarkdown(lines[i].trim().replace(/^\d+\. /, ''), siteUrl));
        i++;
      }
      const liHtml = items
        .map((item) => `<li style="font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;margin-bottom:8px;">${item}</li>`)
        .join('');
      out.push(
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0;">` +
        `<tr><td style="padding:0 0 0 8px;">` +
        `<ol style="margin:0;padding:0 0 0 20px;">${liHtml}</ol>` +
        `</td></tr></table>`
      );
      continue;
    }

    // Horizontal rule
    if (/^---+$|^\*\*\*+$/.test(line.trim())) {
      out.push(`<div style="height:1px;background:${BORDER};margin:28px 0;font-size:0;line-height:0;">&nbsp;</div>`);
      i++;
      continue;
    }

    // Headings
    const h1m = line.match(/^# (.+)/);
    const h2m = line.match(/^## (.+)/);
    const h3m = line.match(/^### (.+)/);
    const h4m = line.match(/^#### (.+)/);
    if (h1m) {
      out.push(`<h2 style="margin:32px 0 12px;font-size:22px;font-weight:900;color:${TEXT};line-height:1.3;font-family:Georgia,'Times New Roman',serif;letter-spacing:-0.2px;">${inlineMarkdown(h1m[1], siteUrl)}</h2>`);
      i++; continue;
    }
    if (h2m) {
      out.push(`<h3 style="margin:28px 0 10px;font-size:19px;font-weight:800;color:${TEXT};line-height:1.35;font-family:Georgia,'Times New Roman',serif;">${inlineMarkdown(h2m[1], siteUrl)}</h3>`);
      i++; continue;
    }
    if (h3m) {
      out.push(`<h4 style="margin:24px 0 8px;font-size:16px;font-weight:700;color:${TEXT};line-height:1.4;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:0.5px;">${inlineMarkdown(h3m[1], siteUrl)}</h4>`);
      i++; continue;
    }
    if (h4m) {
      out.push(`<p style="margin:20px 0 6px;font-size:14px;font-weight:700;color:${TEXT};font-family:Arial,sans-serif;">${inlineMarkdown(h4m[1], siteUrl)}</p>`);
      i++; continue;
    }

    // Standalone image line: ![alt](url)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = escHtml(imgMatch[1]);
      const src = imgMatch[2].startsWith('http') ? imgMatch[2] : `${siteUrl}${imgMatch[2]}`;
      out.push(
        `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;">` +
        `<tr><td align="center">` +
        `<img src="${escHtml(src)}" alt="${alt}" style="max-width:100%;height:auto;display:block;border-radius:2px;" />` +
        (alt ? `<p style="margin:8px 0 0;font-size:11px;color:${TEXT_MUTED};font-family:Arial,sans-serif;text-align:center;font-style:italic;">${alt}</p>` : '') +
        `</td></tr></table>`
      );
      i++; continue;
    }

    // Empty line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Regular paragraph — collect consecutive non-special lines
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^#{1,4} /.test(lines[i]) &&
      !/^[-*+] /.test(lines[i].trim()) &&
      !/^\d+\. /.test(lines[i].trim()) &&
      !/^> /.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('```') &&
      !/^---+$|^\*\*\*+$/.test(lines[i].trim()) &&
      !isSpecialBlock(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      const paraHtml = paraLines.map((l) => inlineMarkdown(l, siteUrl)).join(' ');
      out.push(`<p style="margin:0 0 18px;font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;">${paraHtml}</p>`);
    }
  }

  return out.join('\n');
}

export function buildNewsletterHtml(data: NewsletterTemplateData): string {
  const site        = data.siteUrl.replace(/\/$/, '');
  const postUrl     = `${site}/blog/${data.slug}`;
  const blogUrl     = `${site}/blog`;
  const privUrl     = `${site}/privacy`;
  const currentYear = new Date().getFullYear();
  const dateStr     = formatDate(data.publishedAt);
  const todayShort  = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase();
  const previewText = data.previewText || data.excerpt;
  const mins        = readingTime(data.content);
  const category    = data.category || 'WAVHub Insights';

  const trackedPostUrl = (data.campaignId && data.subscriberToken)
    ? `${site}/api/track/click/${data.campaignId}/${data.subscriberToken}?url=${encodeURIComponent(postUrl)}`
    : postUrl;

  const trackingPixel = (data.campaignId && data.subscriberToken)
    ? `<img src="${site}/api/track/open/${data.campaignId}/${data.subscriberToken}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;" />`
    : '';

  const articleBodyHtml = markdownToEmailHtml(data.content || '', site);

  const tagsHtml = (data.tags && data.tags.length > 0)
    ? `<tr>
          <td style="padding:24px 36px 0;">
            <p style="margin:0 0 10px;font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${TEXT_MUTED};font-family:Arial,sans-serif;">Topics</p>
            <p style="margin:0;">
              ${data.tags.map((t) => `<span style="display:inline-block;border:1px solid ${BORDER};color:${TEXT_SEC};font-size:10px;font-weight:600;padding:5px 12px;margin:0 6px 6px 0;font-family:Arial,sans-serif;background:#fafafa;border-radius:2px;">${escHtml(t)}</span>`).join('')}
            </p>
          </td>
        </tr>`
    : '';

  const titleFontSize = data.title.length <= 40 ? '28' : data.title.length <= 70 ? '23' : '19';
  const authorInitial = escHtml((data.author || 'W').charAt(0).toUpperCase());

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(data.title)}</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
</head>
<body style="margin:0;padding:0;background:${OUTER_BG};font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">

  <!-- Preview text (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;color:${OUTER_BG};line-height:1px;">
    ${escHtml(previewText.slice(0, 140))}&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${OUTER_BG};padding:40px 16px 56px;">
    <tr><td align="center">

      <table width="600" cellpadding="0" cellspacing="0" border="0"
             style="max-width:600px;width:100%;background:${CARD_BG};border:1px solid ${BORDER};border-radius:2px;overflow:hidden;">

        <!-- 1. DARK HEADER BAND -->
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
                  <span style="font-size:10px;font-weight:600;letter-spacing:1.5px;color:rgba(255,255,255,0.45);font-family:Arial,sans-serif;text-transform:uppercase;">${escHtml(todayShort)}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- 2. GOLD ACCENT BAR -->
        <tr>
          <td style="padding:0;line-height:0;">
            <div style="height:3px;background:${GOLD};font-size:0;line-height:0;">&nbsp;</div>
          </td>
        </tr>

        <!-- 3. CATEGORY KICKER -->
        <tr>
          <td style="padding:32px 36px 0;">
            <span style="display:inline-block;font-size:9px;font-weight:800;letter-spacing:3px;text-transform:uppercase;color:${DARK};font-family:Arial,sans-serif;border-bottom:2px solid ${GOLD};padding-bottom:4px;">
              ${escHtml(category)}
            </span>
          </td>
        </tr>

        <!-- 4. ARTICLE TITLE -->
        <tr>
          <td style="padding:18px 36px 0;">
            <h1 style="margin:0;font-size:${titleFontSize}px;font-weight:900;color:${TEXT};line-height:1.3;font-family:Georgia,'Times New Roman',serif;letter-spacing:-0.3px;word-break:break-word;">
              ${escHtml(data.title)}
            </h1>
          </td>
        </tr>

        <!-- 5. META ROW -->
        <tr>
          <td style="padding:14px 36px 0;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="vertical-align:middle;">
                  <div style="width:28px;height:28px;background:${GOLD};border-radius:50%;display:inline-block;text-align:center;line-height:28px;font-size:13px;font-weight:900;color:${DARK};font-family:Arial,sans-serif;">
                    ${authorInitial}
                  </div>
                </td>
                <td style="padding-left:10px;vertical-align:middle;">
                  <span style="font-size:12px;font-weight:700;color:${TEXT};font-family:Arial,sans-serif;">${escHtml(data.author || 'WAVHub Team')}</span>
                  <span style="font-size:12px;color:${TEXT_MUTED};font-family:Arial,sans-serif;">&nbsp;&nbsp;&middot;&nbsp;&nbsp;${escHtml(dateStr)}&nbsp;&nbsp;&middot;&nbsp;&nbsp;${mins} min read</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- 6. THIN RULE -->
        <tr>
          <td style="padding:20px 36px 0;">
            <div style="height:1px;background:${BORDER};font-size:0;line-height:0;">&nbsp;</div>
          </td>
        </tr>

        <!-- 7. FULL ARTICLE BODY -->
        <tr>
          <td style="padding:28px 36px 0;">
            ${articleBodyHtml || `<p style="margin:0 0 18px;font-size:15px;line-height:1.85;color:${TEXT_SEC};font-family:Arial,sans-serif;">${escHtml(data.excerpt)}</p>`}
          </td>
        </tr>

        <!-- 8. READ ON WEBSITE LINK -->
        <tr>
          <td style="padding:24px 36px 0;">
            <div style="height:1px;background:${BORDER};margin-bottom:20px;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0;font-size:14px;line-height:1.7;color:${TEXT_SEC};font-family:Arial,sans-serif;">
              Read more Insights on our website
              (<a href="${trackedPostUrl}"
                 target="_blank"
                 rel="noopener noreferrer"
                 style="color:${DARK};font-weight:700;text-decoration:underline;">click here</a>).
            </p>
          </td>
        </tr>

        <!-- TAGS (optional) -->
        ${tagsHtml}

        <!-- ABOUT WAVHUB -->
        <tr>
          <td style="padding:28px 36px 0;">
            <div style="height:1px;background:${BORDER};margin-bottom:24px;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0 0 6px;font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${TEXT_MUTED};font-family:Arial,sans-serif;">About WAVHub</p>
            <p style="margin:0;color:${TEXT_SEC};font-size:13px;line-height:1.8;font-family:Arial,sans-serif;">
              WAVHub is a programmatic audio advertising platform &mdash; connecting brands to commuters across transit hubs, retail environments, and public spaces through data-driven audio campaigns.
            </p>
          </td>
        </tr>

        <!-- DARK FOOTER BAND -->
        <tr>
          <td style="background:${DARK};padding:24px 36px 28px;margin-top:32px;">
            <div style="height:2px;background:${GOLD};margin-bottom:20px;font-size:0;line-height:0;">&nbsp;</div>
            <p style="margin:0 0 10px;color:rgba(255,255,255,0.4);font-size:11px;line-height:1.7;font-family:Arial,sans-serif;">
              You&rsquo;re receiving WAVHub Insights because you subscribed at
              <a href="${site}" style="color:rgba(255,255,255,0.7);text-decoration:underline;font-weight:600;">wavhub.global</a>.
            </p>
            <p style="margin:0;font-size:11px;font-family:Arial,sans-serif;">
              <a href="${data.unsubscribeUrl}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">Unsubscribe</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <a href="${privUrl}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">Privacy Policy</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <a href="${blogUrl}" style="color:rgba(255,255,255,0.4);text-decoration:underline;">All Insights</a>
              <span style="color:rgba(255,255,255,0.2);">&nbsp;&middot;&nbsp;</span>
              <span style="color:rgba(255,255,255,0.25);">&copy; ${currentYear} WAVHub</span>
            </p>
          </td>
        </tr>

      </table>

    </td></tr>
  </table>

  ${trackingPixel}
</body>
</html>`.trim();
}
