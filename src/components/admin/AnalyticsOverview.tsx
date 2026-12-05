/**
 * AnalyticsOverview
 * Admin analytics dashboard — subscriber growth, campaign performance,
 * open/click rates, and blog stats. All data from /api/admin/analytics.
 */
import { useState, useEffect } from 'react';
import {
  Users, FileText, Eye,
  RefreshCw, AlertCircle, Send, BarChart2, Megaphone, Link2, MousePointer,
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface GrowthPoint { month: string; label: string; count: number; }

interface CampaignStat {
  id: number; title: string; sentAt: string;
  recipients: number; opens: number; clicks: number;
  openRate: number; clickRate: number; sentBy: string | null;
}

interface AnalyticsData {
  subscribers: {
    total: number; active: number; inactive: number;
    growth: GrowthPoint[];
  };
  campaigns: {
    total: number; totalDelivered: number; totalOpens: number;
    avgOpenRate: number; list: CampaignStat[];
  };
  blog: {
    total: number; published: number; draft: number;
    byCategory: { category: string; count: number }[];
  };
  hooks?: {
    total: number; totalClicks: number;
    byPlatform: { platform: string; count: number; clicks: number }[];
  };
}

// ── Mini bar chart (pure CSS, no library) ─────────────────────────────────────

function MiniBarChart({ data, color = '#f5c518' }: { data: { label: string; count: number }[]; color?: string }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="flex items-end gap-1.5 h-20 w-full">
      {data.map((d) => {
        const pct = Math.round((d.count / max) * 100);
        return (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1 group relative">
            <div
              className="w-full rounded-t transition-all duration-500"
              style={{ height: `${Math.max(pct, 4)}%`, background: color, opacity: pct === 0 ? 0.2 : 1 }}
            />
            {/* Tooltip */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#222] text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {d.count}
            </div>
            <span className="text-[#444] text-[9px] leading-none truncate w-full text-center">{d.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── Stat hero card ─────────────────────────────────────────────────────────────

function HeroStat({
  icon: Icon, label, value, sub, color = '#f5c518', trend,
}: {
  icon: React.ElementType; label: string; value: string | number;
  sub?: string; color?: string; trend?: string;
}) {
  return (
    <div className="bg-[#161616] border border-[#222] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon size={16} style={{ color }} />
        </div>
        {trend && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#b6f51820', color: '#b6f518' }}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-3xl font-black text-white leading-none">{value}</p>
        <p className="text-[#555] text-xs mt-1.5 uppercase tracking-widest font-semibold">{label}</p>
        {sub && <p className="text-[#444] text-xs mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

// ── Rate badge ────────────────────────────────────────────────────────────────

function RateBadge({ rate, label }: { rate: number; label: string }) {
  const color = rate >= 30 ? '#b6f518' : rate >= 15 ? '#f5c518' : '#888';
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="relative w-10 h-10">
        <svg viewBox="0 0 36 36" className="w-10 h-10 -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="#222" strokeWidth="3" />
          <circle
            cx="18" cy="18" r="15" fill="none"
            stroke={color} strokeWidth="3"
            strokeDasharray={`${(rate / 100) * 94.2} 94.2`}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold" style={{ color }}>
          {rate}%
        </span>
      </div>
      <span className="text-[#555] text-[9px] uppercase tracking-widest">{label}</span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function AnalyticsOverview() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/admin/analytics');
      if (!res.ok) throw new Error('Failed to load analytics');
      setData(await res.json() as AnalyticsData);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 gap-3 text-[#555]">
        <RefreshCw size={18} className="animate-spin" />
        <span className="text-sm">Loading analytics…</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-[#666]">
        <AlertCircle size={24} />
        <p className="text-sm">{error ?? 'No data available'}</p>
        <button onClick={load} className="text-xs text-[#f5c518] hover:underline">Retry</button>
      </div>
    );
  }

  const { subscribers, campaigns, blog } = data;
  const hooks = data.hooks ?? { total: 0, totalClicks: 0, byPlatform: [] };
  const totalClicks = campaigns.list.reduce((s, c) => s + c.clicks, 0);
  const avgClickRate = campaigns.totalDelivered > 0
    ? Math.round((totalClicks / campaigns.totalDelivered) * 100) : 0;

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <BarChart2 size={18} className="text-[#f5c518]" />
            Analytics Overview
          </h2>
          <p className="text-[#555] text-sm mt-0.5">Email performance, subscriber growth, and content stats</p>
        </div>
        <button
          onClick={load}
          className="flex items-center gap-1.5 text-xs text-[#555] hover:text-white border border-[#2a2a2a] hover:border-[#444] px-3 py-2 rounded transition-colors"
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* ── Hero stats ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <HeroStat icon={Users} label="Active subscribers" value={subscribers.active} sub={`${subscribers.total} total`} color="#f5c518" />
        <HeroStat icon={Megaphone} label="Campaigns sent" value={campaigns.total} sub={`${campaigns.totalDelivered.toLocaleString()} delivered`} color="#b6f518" />
        <HeroStat icon={Eye} label="Avg open rate" value={`${campaigns.avgOpenRate}%`} sub={`${campaigns.totalOpens} total opens`} color="#1848f5" />
        <HeroStat icon={FileText} label="Blog posts" value={blog.published} sub={`${blog.draft} drafts`} color="#f5c518" />
      </div>

      {/* ── Hooks summary ────────────────────────────────────────────────────── */}
      {hooks.total > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <HeroStat icon={Link2} label="Social hooks" value={hooks.total} sub="active short links" color="#b6f518" />
          <HeroStat icon={MousePointer} label="Hook clicks" value={hooks.totalClicks} sub="total tracked clicks" color="#f5c518" />
          {hooks.byPlatform.slice(0, 2).map((p) => (
            <div key={p.platform} className="bg-[#161616] border border-[#222] rounded-xl p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#f5c518]/10">
                <Link2 size={16} className="text-[#f5c518]" />
              </div>
              <div>
                <p className="text-3xl font-black text-white leading-none">{p.clicks}</p>
                <p className="text-[#555] text-xs mt-1.5 uppercase tracking-widest font-semibold capitalize">{p.platform} clicks</p>
                <p className="text-[#444] text-xs mt-0.5">{p.count} hook{p.count !== 1 ? 's' : ''}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Subscriber growth chart ──────────────────────────────────────────── */}
      <div className="bg-[#161616] border border-[#222] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white text-sm font-bold">Subscriber Growth</h3>
            <p className="text-[#555] text-xs mt-0.5">New subscribers per month (last 6 months)</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#555]">Active <span className="text-[#f5c518] font-bold">{subscribers.active}</span></span>
            <span className="text-[#555]">Inactive <span className="text-white font-bold">{subscribers.inactive}</span></span>
          </div>
        </div>
        <MiniBarChart data={subscribers.growth.map((g) => ({ label: g.label, count: g.count }))} color="#f5c518" />
      </div>

      {/* ── Campaign performance table ───────────────────────────────────────── */}
      <div className="bg-[#161616] border border-[#222] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#222] flex items-center justify-between">
          <div>
            <h3 className="text-white text-sm font-bold">Campaign Performance</h3>
            <p className="text-[#555] text-xs mt-0.5">Open and click rates per send</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#555]">Avg open <span className="text-[#f5c518] font-bold">{campaigns.avgOpenRate}%</span></span>
            <span className="text-[#555]">Avg click <span className="text-white font-bold">{avgClickRate}%</span></span>
          </div>
        </div>

        {campaigns.list.length === 0 ? (
          <div className="flex flex-col items-center py-12 gap-2 text-[#444]">
            <Send size={24} />
            <p className="text-sm">No campaigns sent yet</p>
            <p className="text-xs">Send your first campaign from the Campaigns tab</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1e1e1e]">
                  {['Campaign', 'Sent', 'Recipients', 'Opens', 'Clicks', 'Rates'].map((h) => (
                    <th key={h} className="text-left text-[#444] text-xs uppercase tracking-widest px-5 py-3 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {campaigns.list.map((c, i) => (
                  <tr key={c.id} className={`border-b border-[#1a1a1a] hover:bg-[#1a1a1a] transition-colors ${i % 2 === 0 ? '' : 'bg-[#0f0f0f]'}`}>
                    <td className="px-5 py-3.5">
                      <p className="text-white font-medium text-xs leading-snug max-w-[200px] truncate">{c.title}</p>
                      <p className="text-[#444] text-xs">{c.sentBy ?? 'admin'}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[#666] text-xs whitespace-nowrap">
                      {new Date(c.sentAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: '2-digit' })}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-white font-bold">{c.recipients.toLocaleString()}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[#f5c518] font-bold">{c.opens}</span>
                      <span className="text-[#444] text-xs ml-1">({c.openRate}%)</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-[#b6f518] font-bold">{c.clicks}</span>
                      <span className="text-[#444] text-xs ml-1">({c.clickRate}%)</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <RateBadge rate={c.openRate} label="Open" />
                        <RateBadge rate={c.clickRate} label="Click" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Blog + subscriber split ──────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Blog by category */}
        <div className="bg-[#161616] border border-[#222] rounded-xl p-5">
          <h3 className="text-white text-sm font-bold mb-1">Blog Posts by Category</h3>
          <p className="text-[#555] text-xs mb-4">{blog.published} published · {blog.draft} drafts</p>
          {blog.byCategory.length === 0 ? (
            <p className="text-[#444] text-xs">No posts yet</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {blog.byCategory.map((c) => {
                const pct = Math.round((c.count / blog.published) * 100);
                return (
                  <div key={c.category}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#888] truncate max-w-[160px]">{c.category}</span>
                      <span className="text-white font-bold">{c.count}</span>
                    </div>
                    <div className="h-1.5 bg-[#222] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #f5c518, #b6f518)' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Subscriber status split */}
        <div className="bg-[#161616] border border-[#222] rounded-xl p-5">
          <h3 className="text-white text-sm font-bold mb-1">Subscriber Status</h3>
          <p className="text-[#555] text-xs mb-4">{subscribers.total} total subscribers</p>
          <div className="flex flex-col gap-4">
            {/* Visual split bar */}
            <div className="h-3 bg-[#222] rounded-full overflow-hidden flex">
              <div
                className="h-full transition-all duration-700"
                style={{
                  width: subscribers.total > 0 ? `${Math.round((subscribers.active / subscribers.total) * 100)}%` : '0%',
                  background: 'linear-gradient(90deg, #f5c518, #b6f518)',
                }}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1a1a1a] rounded-lg p-3 border border-[#2a2a2a]">
                <p className="text-2xl font-black text-[#f5c518]">{subscribers.active}</p>
                <p className="text-[#555] text-xs mt-0.5 uppercase tracking-widest">Active</p>
                <p className="text-[#444] text-xs mt-0.5">
                  {subscribers.total > 0 ? Math.round((subscribers.active / subscribers.total) * 100) : 0}% of total
                </p>
              </div>
              <div className="bg-[#1a1a1a] rounded-lg p-3 border border-[#2a2a2a]">
                <p className="text-2xl font-black text-white">{subscribers.inactive}</p>
                <p className="text-[#555] text-xs mt-0.5 uppercase tracking-widest">Inactive</p>
                <p className="text-[#444] text-xs mt-0.5">
                  {subscribers.total > 0 ? Math.round((subscribers.inactive / subscribers.total) * 100) : 0}% of total
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
