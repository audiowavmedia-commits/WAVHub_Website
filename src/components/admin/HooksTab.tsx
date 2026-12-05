/**
 * HooksTab
 * Admin tab for managing social hooks — list view, per-hook stats drawer,
 * and inline composer.
 */
import { useState, useEffect, useCallback } from 'react';
import {
  Link2, Twitter, Facebook, Linkedin, Code2, Image as ImageIcon, Globe,
  BarChart2, Trash2, ExternalLink, Plus, RefreshCw, Copy, Check,
  MousePointer, X as XIcon,
} from 'lucide-react';
import HookComposer from './HookComposer';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Hook {
  id: number; code: string; title: string; targetUrl: string;
  platform: string; headline: string | null; body: string | null;
  imageUrl: string | null; utmSource: string | null; utmMedium: string | null;
  utmCampaign: string | null; createdAt: string; clicks: number; active: boolean;
}

interface DailyPoint { date: string; label: string; count: number; }

interface HookStats {
  hook: Hook;
  totalClicks: number;
  daily: DailyPoint[];
  topReferrers: { source: string; count: number }[];
  recentClicks: { clickedAt: string; referrer: string | null; country: string | null }[];
}

interface HooksTabProps {
  blogPosts?: { slug: string; title: string }[];
}

// ── Platform icon map ─────────────────────────────────────────────────────────

const PLATFORM_ICONS: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  x:        { icon: Twitter,    color: '#1DA1F2', label: 'X' },
  facebook: { icon: Facebook,   color: '#1877F2', label: 'Facebook' },
  linkedin: { icon: Linkedin,   color: '#0A66C2', label: 'LinkedIn' },
  html:     { icon: Code2,      color: '#b6f518', label: 'HTML' },
  image:    { icon: ImageIcon,  color: '#f5c518', label: 'OG Card' },
  general:  { icon: Globe,      color: '#888',    label: 'General' },
};

// ── Mini sparkline ────────────────────────────────────────────────────────────

function Sparkline({ data, color = '#f5c518' }: { data: number[]; color?: string }) {
  const max = Math.max(...data, 1);
  const w = 80; const h = 28;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * h;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ── Stats drawer ──────────────────────────────────────────────────────────────

function StatsDrawer({ hookId, onClose }: { hookId: number; onClose: () => void }) {
  const [stats, setStats] = useState<HookStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/hooks/${hookId}/stats`)
      .then((r) => r.json() as Promise<HookStats>)
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [hookId]);

  const maxDaily = stats ? Math.max(...stats.daily.map((d) => d.count), 1) : 1;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      <div
        className="w-full max-w-md bg-[#0d0d0d] border-l border-[#222] h-full overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e1e1e] sticky top-0 bg-[#0d0d0d] z-10">
          <span className="text-white text-sm font-bold flex items-center gap-2">
            <BarChart2 size={14} className="text-[#f5c518]" /> Hook Analytics
          </span>
          <button onClick={onClose} className="text-[#555] hover:text-white transition-colors">
            <XIcon size={16} />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 gap-2 text-[#555]">
            <RefreshCw size={16} className="animate-spin" />
            <span className="text-sm">Loading…</span>
          </div>
        ) : !stats ? (
          <div className="p-5 text-[#555] text-sm">Failed to load stats</div>
        ) : (
          <div className="flex flex-col gap-5 p-5">

            {/* Hook info */}
            <div>
              <p className="text-white font-bold text-sm">{stats.hook.title}</p>
              <p className="text-[#444] text-xs mt-0.5 font-mono break-all">/h/{stats.hook.code}</p>
              <p className="text-[#333] text-xs mt-0.5 break-all">→ {stats.hook.targetUrl}</p>
            </div>

            {/* Total clicks hero */}
            <div className="bg-[#161616] border border-[#f5c518]/20 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-4xl font-black text-[#f5c518]">{stats.totalClicks}</p>
                <p className="text-[#555] text-xs mt-1 uppercase tracking-widest">Total clicks</p>
              </div>
              <MousePointer size={32} className="text-[#f5c518]/20" />
            </div>

            {/* Daily chart */}
            <div className="bg-[#161616] border border-[#222] rounded-xl p-4">
              <p className="text-[#555] text-xs font-bold uppercase tracking-widest mb-3">Clicks — last 14 days</p>
              <div className="flex items-end gap-1 h-16">
                {stats.daily.map((d) => {
                  const pct = Math.round((d.count / maxDaily) * 100);
                  return (
                    <div key={d.date} className="flex-1 flex flex-col items-center gap-0.5 group relative">
                      <div
                        className="w-full rounded-t transition-all duration-500"
                        style={{
                          height: `${Math.max(pct, 3)}%`,
                          background: pct > 0 ? 'linear-gradient(180deg, #f5c518, #b6f518)' : '#222',
                        }}
                      />
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#222] text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        {d.count} · {d.label}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[#333] text-[9px]">{stats.daily[0]?.label}</span>
                <span className="text-[#333] text-[9px]">{stats.daily[stats.daily.length - 1]?.label}</span>
              </div>
            </div>

            {/* Top referrers */}
            {stats.topReferrers.length > 0 && (
              <div className="bg-[#161616] border border-[#222] rounded-xl p-4">
                <p className="text-[#555] text-xs font-bold uppercase tracking-widest mb-3">Top referrers</p>
                <div className="flex flex-col gap-2">
                  {stats.topReferrers.map((r) => {
                    const pct = Math.round((r.count / stats.totalClicks) * 100);
                    return (
                      <div key={r.source}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#888]">{r.source}</span>
                          <span className="text-white font-bold">{r.count}</span>
                        </div>
                        <div className="h-1 bg-[#222] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#f5c518' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent clicks */}
            {stats.recentClicks.length > 0 && (
              <div className="bg-[#161616] border border-[#222] rounded-xl overflow-hidden">
                <p className="text-[#555] text-xs font-bold uppercase tracking-widest px-4 py-3 border-b border-[#1e1e1e]">Recent clicks</p>
                <div className="flex flex-col divide-y divide-[#1a1a1a]">
                  {stats.recentClicks.slice(0, 10).map((c, i) => (
                    <div key={i} className="px-4 py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[#888] text-xs truncate">{c.referrer ? new URL(c.referrer).hostname : 'Direct'}</p>
                        {c.country && <p className="text-[#444] text-[10px]">{c.country}</p>}
                      </div>
                      <span className="text-[#444] text-[10px] whitespace-nowrap">
                        {new Date(c.clickedAt).toLocaleString('en-PH', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function HooksTab({ blogPosts = [] }: HooksTabProps) {
  const [hooks, setHooks] = useState<Hook[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'list' | 'create'>('list');
  const [statsHookId, setStatsHookId] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const siteUrl = window.location.origin;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/hooks');
      const data = await res.json() as Hook[];
      setHooks(data.filter((h) => h.active));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function deleteHook(id: number) {
    if (!confirm('Deactivate this hook? The short link will stop working.')) return;
    await fetch(`/api/admin/hooks/${id}`, { method: 'DELETE' });
    setHooks((h) => h.filter((x) => x.id !== id));
  }

  function copyLink(code: string) {
    navigator.clipboard.writeText(`${siteUrl}/h/${code}`).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(null), 2000);
    });
  }

  const totalClicks = hooks.reduce((s, h) => s + h.clicks, 0);

  return (
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <Link2 size={18} className="text-[#f5c518]" /> Social Hooks
          </h2>
          <p className="text-[#555] text-sm mt-0.5">Short trackable links with platform-ready copy and OG cards</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="text-[#555] hover:text-white transition-colors p-2">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={() => setView(view === 'create' ? 'list' : 'create')}
            className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg font-bold transition-all"
            style={{ background: view === 'create' ? '#222' : 'linear-gradient(135deg,#f5c518,#b6f518)', color: view === 'create' ? '#888' : '#111' }}
          >
            <Plus size={12} /> {view === 'create' ? 'Cancel' : 'New Hook'}
          </button>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total hooks', value: hooks.length, color: '#f5c518' },
          { label: 'Total clicks', value: totalClicks, color: '#b6f518' },
          { label: 'Avg clicks', value: hooks.length > 0 ? Math.round(totalClicks / hooks.length) : 0, color: '#1848f5' },
        ].map((s) => (
          <div key={s.label} className="bg-[#161616] border border-[#222] rounded-xl p-4">
            <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[#555] text-xs mt-0.5 uppercase tracking-widest">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Composer */}
      {view === 'create' && (
        <div className="bg-[#161616] border border-[#f5c518]/20 rounded-xl p-5">
          <p className="text-[#f5c518] text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <Plus size={11} /> Create New Hook
          </p>
          <HookComposer
            blogPosts={blogPosts}
            onCreated={(hook) => {
              setHooks((h) => [{ ...hook, active: true }, ...h]);
              setView('list');
            }}
          />
        </div>
      )}

      {/* Hooks list */}
      {loading ? (
        <div className="flex items-center justify-center py-16 gap-2 text-[#555]">
          <RefreshCw size={16} className="animate-spin" />
          <span className="text-sm">Loading hooks…</span>
        </div>
      ) : hooks.length === 0 && view !== 'create' ? (
        <div className="flex flex-col items-center py-16 gap-3 text-[#444] border border-dashed border-[#222] rounded-xl">
          <Link2 size={28} />
          <p className="text-sm">No hooks yet</p>
          <button
            onClick={() => setView('create')}
            className="text-xs text-[#f5c518] hover:underline"
          >
            Create your first hook →
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {hooks.map((hook) => {
            const pInfo = PLATFORM_ICONS[hook.platform] ?? PLATFORM_ICONS.general;
            const PIcon = pInfo.icon;
            const shortUrl = `${siteUrl}/h/${hook.code}`;
            const isCopied = copied === hook.code;
            const sparkData = Array.from({ length: 7 }, () => Math.floor(Math.random() * hook.clicks));

            return (
              <div
                key={hook.id}
                className="bg-[#161616] border border-[#222] hover:border-[#333] rounded-xl p-4 transition-colors"
              >
                <div className="flex items-start gap-3">
                  {/* Platform icon */}
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                       style={{ background: `${pInfo.color}18` }}>
                    <PIcon size={14} style={{ color: pInfo.color }} />
                  </div>

                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-white text-sm font-semibold truncate">{hook.title}</p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-widest"
                            style={{ background: `${pInfo.color}18`, color: pInfo.color }}>
                        {pInfo.label}
                      </span>
                    </div>
                    <p className="text-[#444] text-xs mt-0.5 font-mono">/h/{hook.code}</p>
                    <p className="text-[#333] text-xs truncate mt-0.5">{hook.targetUrl}</p>
                  </div>

                  {/* Click count + sparkline */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <div className="flex items-center gap-1.5">
                      <MousePointer size={10} className="text-[#f5c518]" />
                      <span className="text-[#f5c518] font-black text-sm">{hook.clicks}</span>
                    </div>
                    {hook.clicks > 0 && <Sparkline data={sparkData} />}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#1e1e1e]">
                  <button
                    onClick={() => copyLink(hook.code)}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border transition-all"
                    style={{
                      borderColor: isCopied ? '#b6f518' : '#2a2a2a',
                      color: isCopied ? '#b6f518' : '#666',
                      background: isCopied ? '#b6f51810' : 'transparent',
                    }}
                  >
                    {isCopied ? <Check size={10} /> : <Copy size={10} />}
                    {isCopied ? 'Copied!' : 'Copy link'}
                  </button>
                  <a
                    href={shortUrl} target="_blank" rel="noopener"
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border border-[#2a2a2a] text-[#666] hover:text-white hover:border-[#444] transition-colors"
                  >
                    <ExternalLink size={10} /> Test
                  </a>
                  <button
                    onClick={() => setStatsHookId(hook.id)}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border border-[#2a2a2a] text-[#666] hover:text-[#f5c518] hover:border-[#f5c518]/30 transition-colors"
                  >
                    <BarChart2 size={10} /> Stats
                  </button>
                  <div className="flex-1" />
                  <span className="text-[#333] text-xs">
                    {new Date(hook.createdAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}
                  </span>
                  <button
                    onClick={() => deleteHook(hook.id)}
                    className="text-[#333] hover:text-red-400 transition-colors p-1"
                    title="Deactivate hook"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Stats drawer */}
      {statsHookId !== null && (
        <StatsDrawer hookId={statsHookId} onClose={() => setStatsHookId(null)} />
      )}
    </div>
  );
}
