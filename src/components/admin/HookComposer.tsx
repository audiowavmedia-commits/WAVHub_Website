/**
 * HookComposer
 * Create a social hook — a short trackable link with platform-specific copy.
 * Outputs: short link, X post, Facebook post, LinkedIn post, HTML snippet,
 *          and a downloadable OG card image (PNG/JPEG).
 */
import { useState, useCallback } from 'react';
import {
  Link2, Twitter, Facebook, Linkedin, Code2, Image as ImageIcon,
  Copy, Check, Download, Plus, ChevronDown, ChevronUp, ExternalLink,
  Sparkles, Globe, Tag,
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

type Platform = 'x' | 'facebook' | 'linkedin' | 'html' | 'image' | 'general';

interface HookForm {
  title: string;
  targetUrl: string;
  platform: Platform;
  headline: string;
  body: string;
  imageUrl: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

interface CreatedHook {
  id: number;
  code: string;
  title: string;
  targetUrl: string;
  platform: string;
  headline: string | null;
  body: string | null;
  imageUrl: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  createdAt: string;
  clicks: number;
}

interface HookComposerProps {
  onCreated?: (hook: CreatedHook) => void;
  blogPosts?: { slug: string; title: string }[];
}

// ── Platform config ───────────────────────────────────────────────────────────

const PLATFORMS: { id: Platform; label: string; icon: React.ElementType; color: string; charLimit?: number; hint: string }[] = [
  { id: 'x',        label: 'X / Twitter', icon: Twitter,    color: '#1DA1F2', charLimit: 280, hint: 'Short punchy hook — under 280 chars' },
  { id: 'facebook', label: 'Facebook',    icon: Facebook,   color: '#1877F2', charLimit: 500, hint: 'Conversational, question-led copy' },
  { id: 'linkedin', label: 'LinkedIn',    icon: Linkedin,   color: '#0A66C2', charLimit: 700, hint: 'Professional insight + CTA' },
  { id: 'html',     label: 'HTML Embed',  icon: Code2,      color: '#b6f518', hint: 'Clickable banner snippet for emails or pages' },
  { id: 'image',    label: 'OG Card',     icon: ImageIcon,  color: '#f5c518', hint: 'Downloadable PNG/JPEG social card' },
  { id: 'general',  label: 'General Link',icon: Globe,      color: '#888',    hint: 'Plain short link — no platform copy' },
];

// ── Copy helpers ──────────────────────────────────────────────────────────────

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  }, []);
  return { copied, copy };
}

// ── OG Card canvas renderer ───────────────────────────────────────────────────

function downloadOgCard(hook: CreatedHook, shortUrl: string, format: 'png' | 'jpeg') {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, 1200, 630);

  // Gold accent bar
  const grad = ctx.createLinearGradient(0, 0, 1200, 0);
  grad.addColorStop(0, '#f5c518');
  grad.addColorStop(1, '#b6f518');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 8);

  // WAVHub wordmark
  ctx.fillStyle = '#f5c518';
  ctx.font = 'bold 32px Arial, sans-serif';
  ctx.fillText('WAVHub', 60, 80);

  // Headline
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 52px Arial, sans-serif';
  const headline = hook.headline || hook.title;
  // Word-wrap at ~900px
  const words = headline.split(' ');
  let line = '';
  let y = 200;
  for (const word of words) {
    const test = line + word + ' ';
    if (ctx.measureText(test).width > 1080 && line) {
      ctx.fillText(line.trim(), 60, y);
      line = word + ' ';
      y += 70;
    } else {
      line = test;
    }
  }
  ctx.fillText(line.trim(), 60, y);

  // Body excerpt
  if (hook.body) {
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '28px Arial, sans-serif';
    const excerpt = hook.body.length > 120 ? hook.body.slice(0, 120) + '…' : hook.body;
    ctx.fillText(excerpt, 60, y + 80);
  }

  // Short URL pill
  ctx.fillStyle = 'rgba(245,197,24,0.15)';
  ctx.beginPath();
  ctx.roundRect(60, 540, 400, 50, 25);
  ctx.fill();
  ctx.fillStyle = '#f5c518';
  ctx.font = 'bold 22px Arial, sans-serif';
  ctx.fillText(shortUrl, 80, 572);

  // Download
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const ext = format;
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wavhub-hook-${hook.code}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }, mimeType, 0.92);
}

// ── HTML snippet builder ──────────────────────────────────────────────────────

function buildHtmlSnippet(hook: CreatedHook, shortUrl: string): string {
  return `<!-- WAVHub Hook: ${hook.title} -->
<a href="${shortUrl}" target="_blank" rel="noopener"
   style="display:inline-block;background:linear-gradient(135deg,#111111,#1a1a1a);
          border:1px solid #f5c518;border-radius:12px;padding:20px 28px;
          text-decoration:none;font-family:Inter,Arial,sans-serif;max-width:480px;">
  <p style="margin:0 0 8px;color:#f5c518;font-size:11px;font-weight:700;
             letter-spacing:0.1em;text-transform:uppercase;">WAVHub Insights</p>
  <p style="margin:0 0 10px;color:#ffffff;font-size:18px;font-weight:700;line-height:1.4;">
    ${hook.headline || hook.title}
  </p>
  ${hook.body ? `<p style="margin:0 0 14px;color:rgba(255,255,255,0.6);font-size:14px;line-height:1.6;">
    ${hook.body.slice(0, 120)}${hook.body.length > 120 ? '…' : ''}
  </p>` : ''}
  <span style="color:#f5c518;font-size:13px;font-weight:600;">Read more →</span>
</a>`.trim();
}

// ── Social copy builders ──────────────────────────────────────────────────────

function buildXCopy(hook: CreatedHook, shortUrl: string): string {
  const headline = hook.headline || hook.title;
  const body = hook.body ? `\n\n${hook.body.slice(0, 180)}` : '';
  return `${headline}${body}\n\n${shortUrl}\n\n#WAVHub #AudioAdvertising #Philippines`;
}

function buildFbCopy(hook: CreatedHook, shortUrl: string): string {
  const headline = hook.headline || hook.title;
  const body = hook.body || '';
  return `${headline}\n\n${body}\n\n👉 ${shortUrl}`;
}

function buildLinkedInCopy(hook: CreatedHook, shortUrl: string): string {
  const headline = hook.headline || hook.title;
  const body = hook.body || '';
  return `${headline}\n\n${body}\n\nRead the full piece → ${shortUrl}\n\n#WAVHub #ProgrammaticAudio #AudioAdvertising #Philippines #RetailMedia`;
}

// ── Output panel ──────────────────────────────────────────────────────────────

function OutputPanel({ hook, siteUrl }: { hook: CreatedHook; siteUrl: string }) {
  const { copied, copy } = useCopy();
  const shortUrl = `${siteUrl}/h/${hook.code}`;
  const platform = hook.platform as Platform;

  const xCopy = buildXCopy(hook, shortUrl);
  const fbCopy = buildFbCopy(hook, shortUrl);
  const liCopy = buildLinkedInCopy(hook, shortUrl);
  const htmlSnippet = buildHtmlSnippet(hook, shortUrl);

  function CopyBtn({ text, label }: { text: string; label: string }) {
    const isCopied = copied === label;
    return (
      <button
        onClick={() => copy(text, label)}
        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-all"
        style={{
          borderColor: isCopied ? '#b6f518' : '#333',
          color: isCopied ? '#b6f518' : '#888',
          background: isCopied ? '#b6f51810' : 'transparent',
        }}
      >
        {isCopied ? <Check size={11} /> : <Copy size={11} />}
        {isCopied ? 'Copied!' : label}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-5 mt-2">

      {/* Short link */}
      <div className="bg-[#0d0d0d] border border-[#f5c518]/30 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[#f5c518] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Link2 size={11} /> Short Link
          </span>
          <div className="flex gap-2">
            <CopyBtn text={shortUrl} label="Copy link" />
            <a href={shortUrl} target="_blank" rel="noopener"
               className="flex items-center gap-1 text-xs text-[#555] hover:text-white transition-colors">
              <ExternalLink size={11} /> Test
            </a>
          </div>
        </div>
        <p className="text-white font-mono text-sm break-all">{shortUrl}</p>
        <p className="text-[#444] text-xs mt-1">→ {hook.targetUrl.slice(0, 80)}{hook.targetUrl.length > 80 ? '…' : ''}</p>
      </div>

      {/* Platform outputs */}
      {(platform === 'x' || platform === 'general') && (
        <OutputBlock label="X / Twitter" icon={Twitter} color="#1DA1F2" text={xCopy} copyKey="x-copy" copy={copy} copied={copied} charLimit={280} />
      )}
      {(platform === 'facebook' || platform === 'general') && (
        <OutputBlock label="Facebook" icon={Facebook} color="#1877F2" text={fbCopy} copyKey="fb-copy" copy={copy} copied={copied} />
      )}
      {(platform === 'linkedin' || platform === 'general') && (
        <OutputBlock label="LinkedIn" icon={Linkedin} color="#0A66C2" text={liCopy} copyKey="li-copy" copy={copy} copied={copied} />
      )}
      {(platform === 'html' || platform === 'general') && (
        <OutputBlock label="HTML Embed" icon={Code2} color="#b6f518" text={htmlSnippet} copyKey="html-copy" copy={copy} copied={copied} mono />
      )}

      {/* OG Card download */}
      {(platform === 'image' || platform === 'general') && (
        <div className="bg-[#161616] border border-[#222] rounded-xl p-4">
          <p className="text-[#888] text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <ImageIcon size={11} style={{ color: '#f5c518' }} /> OG Card Download
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => downloadOgCard(hook, shortUrl, 'png')}
              className="flex items-center gap-1.5 text-xs px-4 py-2 rounded border border-[#333] text-[#888] hover:text-white hover:border-[#555] transition-colors"
            >
              <Download size={11} /> PNG (1200×630)
            </button>
            <button
              onClick={() => downloadOgCard(hook, shortUrl, 'jpeg')}
              className="flex items-center gap-1.5 text-xs px-4 py-2 rounded border border-[#333] text-[#888] hover:text-white hover:border-[#555] transition-colors"
            >
              <Download size={11} /> JPEG
            </button>
          </div>
          <p className="text-[#444] text-xs mt-2">Standard OG card size — works on all social platforms</p>
        </div>
      )}

      {/* UTM summary */}
      {(hook.utmSource || hook.utmMedium || hook.utmCampaign) && (
        <div className="bg-[#161616] border border-[#222] rounded-xl p-4">
          <p className="text-[#555] text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <Tag size={11} /> UTM Parameters
          </p>
          <div className="flex flex-wrap gap-2">
            {hook.utmSource && <Chip label="source" value={hook.utmSource} />}
            {hook.utmMedium && <Chip label="medium" value={hook.utmMedium} />}
            {hook.utmCampaign && <Chip label="campaign" value={hook.utmCampaign} />}
          </div>
        </div>
      )}
    </div>
  );
}

function OutputBlock({
  label, icon: Icon, color, text, copyKey, copy, copied, charLimit, mono,
}: {
  label: string; icon: React.ElementType; color: string; text: string;
  copyKey: string; copy: (t: string, k: string) => void; copied: string | null;
  charLimit?: number; mono?: boolean;
}) {
  const isCopied = copied === copyKey;
  const over = charLimit && text.length > charLimit;
  return (
    <div className="bg-[#161616] border border-[#222] rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color }}>
          <Icon size={11} /> {label}
        </span>
        <div className="flex items-center gap-2">
          {charLimit && (
            <span className={`text-xs ${over ? 'text-red-400' : 'text-[#444]'}`}>
              {text.length}/{charLimit}
            </span>
          )}
          <button
            onClick={() => copy(text, copyKey)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-all"
            style={{
              borderColor: isCopied ? '#b6f518' : '#333',
              color: isCopied ? '#b6f518' : '#888',
              background: isCopied ? '#b6f51810' : 'transparent',
            }}
          >
            {isCopied ? <Check size={11} /> : <Copy size={11} />}
            {isCopied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <pre className={`text-[#aaa] text-xs leading-relaxed whitespace-pre-wrap break-words ${mono ? 'font-mono' : 'font-sans'}`}>
        {text}
      </pre>
    </div>
  );
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <span className="text-xs px-2 py-1 rounded bg-[#222] text-[#888]">
      <span className="text-[#555]">{label}=</span>{value}
    </span>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const EMPTY_FORM: HookForm = {
  title: '', targetUrl: '', platform: 'general',
  headline: '', body: '', imageUrl: '',
  utmSource: 'social', utmMedium: '', utmCampaign: '',
};

export default function HookComposer({ onCreated, blogPosts = [] }: HookComposerProps) {
  const [form, setForm] = useState<HookForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdHook, setCreatedHook] = useState<CreatedHook | null>(null);
  const [showUtm, setShowUtm] = useState(false);
  const siteUrl = window.location.origin;

  const selectedPlatform = PLATFORMS.find((p) => p.id === form.platform)!;

  function set(field: keyof HookForm, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  // Auto-fill UTM medium from platform
  function selectPlatform(p: Platform) {
    const mediumMap: Record<Platform, string> = {
      x: 'twitter', facebook: 'facebook', linkedin: 'linkedin',
      html: 'email', image: 'social', general: 'social',
    };
    setForm((f) => ({ ...f, platform: p, utmMedium: mediumMap[p] }));
  }

  // Auto-fill from blog post
  function fillFromPost(slug: string) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) return;
    const url = `${siteUrl}/blog/${slug}`;
    setForm((f) => ({
      ...f,
      title: post.title,
      targetUrl: url,
      headline: post.title,
      utmCampaign: slug,
    }));
  }

  async function handleCreate() {
    if (!form.title.trim() || !form.targetUrl.trim()) {
      setError('Title and target URL are required');
      return;
    }
    setSaving(true); setError(null);
    try {
      const res = await fetch('/api/admin/hooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          targetUrl: form.targetUrl,
          platform: form.platform,
          headline: form.headline || form.title,
          body: form.body,
          imageUrl: form.imageUrl,
          utmSource: form.utmSource,
          utmMedium: form.utmMedium,
          utmCampaign: form.utmCampaign,
        }),
      });
      if (!res.ok) {
        const data = await res.json() as { error?: string };
        throw new Error(data.error ?? 'Failed to create hook');
      }
      const hook = await res.json() as CreatedHook;
      setCreatedHook(hook);
      onCreated?.(hook);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setSaving(false);
    }
  }

  function reset() {
    setForm(EMPTY_FORM);
    setCreatedHook(null);
    setError(null);
  }

  // ── Created state ────────────────────────────────────────────────────────────
  if (createdHook) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#b6f518]/20 flex items-center justify-center">
              <Check size={12} className="text-[#b6f518]" />
            </div>
            <span className="text-white text-sm font-semibold">Hook created — {createdHook.title}</span>
          </div>
          <button onClick={reset} className="flex items-center gap-1.5 text-xs text-[#555] hover:text-white border border-[#2a2a2a] hover:border-[#444] px-3 py-1.5 rounded transition-colors">
            <Plus size={11} /> New hook
          </button>
        </div>
        <OutputPanel hook={createdHook} siteUrl={siteUrl} />
      </div>
    );
  }

  // ── Composer form ────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6">

      {/* Blog post quick-fill */}
      {blogPosts.length > 0 && (
        <div>
          <label className="text-[#555] text-xs uppercase tracking-widest font-semibold block mb-2">
            Quick-fill from blog post
          </label>
          <select
            className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#f5c518]/50 focus:outline-none"
            onChange={(e) => fillFromPost(e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>Select a post to pre-fill…</option>
            {blogPosts.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
          </select>
        </div>
      )}

      {/* Platform selector */}
      <div>
        <label className="text-[#555] text-xs uppercase tracking-widest font-semibold block mb-2">
          Platform
        </label>
        <div className="grid grid-cols-3 gap-2">
          {PLATFORMS.map((p) => {
            const Icon = p.icon;
            const active = form.platform === p.id;
            return (
              <button
                key={p.id}
                onClick={() => selectPlatform(p.id)}
                className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-semibold transition-all"
                style={{
                  borderColor: active ? p.color : '#222',
                  background: active ? `${p.color}12` : '#161616',
                  color: active ? p.color : '#555',
                }}
              >
                <Icon size={16} />
                <span className="text-center leading-tight">{p.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[#444] text-xs mt-2">{selectedPlatform.hint}</p>
      </div>

      {/* Core fields */}
      <div className="flex flex-col gap-4">
        <Field label="Internal title" required>
          <input
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="e.g. July Blog — Programmatic Audio"
            className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#333] focus:border-[#f5c518]/50 focus:outline-none"
          />
        </Field>

        <Field label="Target URL" required hint="Blog post, page, or external URL">
          <input
            value={form.targetUrl}
            onChange={(e) => set('targetUrl', e.target.value)}
            placeholder="https://wavhub.global/blog/..."
            className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#333] focus:border-[#f5c518]/50 focus:outline-none font-mono"
          />
        </Field>

        {form.platform !== 'general' && (
          <>
            <Field label="Headline / Hook copy" hint={selectedPlatform.charLimit ? `Max ${selectedPlatform.charLimit} chars total` : undefined}>
              <div className="relative">
                <input
                  value={form.headline}
                  onChange={(e) => set('headline', e.target.value)}
                  placeholder="The attention-grabbing first line…"
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#333] focus:border-[#f5c518]/50 focus:outline-none pr-16"
                />
                {selectedPlatform.charLimit && (
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs ${form.headline.length > selectedPlatform.charLimit ? 'text-red-400' : 'text-[#444]'}`}>
                    {form.headline.length}
                  </span>
                )}
              </div>
            </Field>

            {form.platform !== 'x' && (
              <Field label="Body copy / Caption">
                <textarea
                  value={form.body}
                  onChange={(e) => set('body', e.target.value)}
                  placeholder="Supporting copy, context, or call to action…"
                  rows={4}
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#333] focus:border-[#f5c518]/50 focus:outline-none resize-none"
                />
              </Field>
            )}
          </>
        )}
      </div>

      {/* UTM accordion */}
      <div className="border border-[#1e1e1e] rounded-xl overflow-hidden">
        <button
          onClick={() => setShowUtm((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs text-[#555] hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2 font-semibold uppercase tracking-widest">
            <Tag size={11} /> UTM Parameters
          </span>
          {showUtm ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        {showUtm && (
          <div className="px-4 pb-4 grid grid-cols-3 gap-3 border-t border-[#1e1e1e] pt-4">
            {(['utmSource', 'utmMedium', 'utmCampaign'] as const).map((key) => (
              <div key={key}>
                <label className="text-[#444] text-xs block mb-1 capitalize">
                  {key.replace('utm', '').toLowerCase()}
                </label>
                <input
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={key === 'utmSource' ? 'social' : key === 'utmMedium' ? 'twitter' : 'jul-2026'}
                  className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded px-2.5 py-2 text-xs text-white placeholder-[#333] focus:border-[#f5c518]/50 focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">{error}</p>
      )}

      <button
        onClick={handleCreate}
        disabled={saving || !form.title.trim() || !form.targetUrl.trim()}
        className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        style={{ background: 'linear-gradient(135deg, #f5c518, #b6f518)', color: '#111' }}
      >
        <Sparkles size={15} />
        {saving ? 'Creating hook…' : 'Create Hook & Generate Outputs'}
      </button>
    </div>
  );
}

function Field({ label, required, hint, children }: {
  label: string; required?: boolean; hint?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-[#555] text-xs uppercase tracking-widest font-semibold block mb-1.5">
        {label}{required && <span className="text-[#f5c518] ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="text-[#333] text-xs mt-1">{hint}</p>}
    </div>
  );
}
