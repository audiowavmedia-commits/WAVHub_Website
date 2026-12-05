import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { admin_dashboard } from 'virtual:content';
import { authClient } from '@/lib/auth/auth-client';
import { Users, FileText, Send, Trash2, LogOut, RefreshCw, CheckCircle, AlertCircle, Mail, Clock, ChevronRight, Plus, Upload, Edit2, X, Save, Eye, EyeOff, Search, Download, TrendingUp, Megaphone, BarChart2, Link2 } from 'lucide-react';
import RichBlogEditor from '@/components/blog/RichBlogEditor';
import CampaignComposer from '@/components/admin/CampaignComposer';
import AnalyticsOverview from '@/components/admin/AnalyticsOverview';
import HooksTab from '@/components/admin/HooksTab';

// ─── Types ────────────────────────────────────────────────────────────────────

// ─── Types ────────────────────────────────────────────────────────────────────

interface Subscriber {
  id: number; name: string; email: string;
  subscribedAt: string; active: boolean; source: string | null;
}

interface BlogPost {
  slug: string; title: string; excerpt: string; author: string;
  publishedAt: string; category: string; tags: string[];
  published: boolean; content: string; seoTitle?: string; seoDescription?: string;
}

interface NewsletterLogEntry {
  id: number; blogSlug: string; blogTitle: string;
  sentAt: string; recipientCount: number; sentBy: string | null;
}

type Tab = 'overview' | 'subscribers' | 'blog' | 'campaigns' | 'hooks' | 'newsletter-log';
type BlogView = 'list' | 'new' | 'edit' | 'compose';

const EMPTY_POST: Omit<BlogPost, 'slug'> = {
  title: '', excerpt: '', author: 'Carlos Hinolan, CEO & CTO, WAVHub',
  publishedAt: new Date().toISOString().split('T')[0],
  category: '', tags: [], published: true, content: '',
  seoTitle: '', seoDescription: '',
};

// ─── Small helpers ─────────────────────────────────────────────────────────────

function Toast({ toast }: { toast: { type: 'success' | 'error'; message: string } | null }) {
  if (!toast) return null;
  return (
    <div className={`fixed top-20 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded shadow-xl text-sm font-medium ${
      toast.type === 'success'
        ? 'bg-[#1a2a1a] border border-green-700 text-green-300'
        : 'bg-[#2a1a1a] border border-red-700 text-red-300'
    }`}>
      {toast.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
      {toast.message}
    </div>
  );
}

function FieldInput({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div>
      <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">{label}</label>
      <input {...props} className={`w-full bg-[#111] border border-[#333] text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors ${props.className ?? ''}`} />
    </div>
  );
}

function FieldTextarea({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <div>
      <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">{label}</label>
      <textarea {...props} className={`w-full bg-[#111] border border-[#333] text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors resize-y ${props.className ?? ''}`} />
    </div>
  );
}

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent }: { label: string; value: string | number; sub?: string; accent?: boolean }) {
  return (
    <div className="p-5 rounded" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
      <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#555' }}>{label}</p>
      <p className="text-3xl font-black" style={{ color: accent ? '#f5c518' : '#fff' }}>{value}</p>
      {sub && <p className="text-xs mt-1" style={{ color: '#555' }}>{sub}</p>}
    </div>
  );
}

// ─── Blog Post Form ────────────────────────────────────────────────────────────

function BlogPostForm({
  initial, onSave, onCancel, isEdit,
}: {
  initial: Partial<BlogPost> & { slug?: string };
  onSave: (data: Partial<BlogPost> & { slug?: string }) => Promise<void>;
  onCancel: () => void;
  isEdit: boolean;
}) {
  const [form, setForm] = useState<Partial<BlogPost> & { slug?: string }>({ ...EMPTY_POST, ...initial });
  const [saving, setSaving] = useState(false);
  const [tagsInput, setTagsInput] = useState((initial.tags ?? []).join(', '));
  const [preview, setPreview] = useState(false);

  function set(field: string, value: unknown) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
      await onSave({ ...form, tags });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="text-white text-lg font-bold">{isEdit ? 'Edit Post' : 'New Blog Post'}</h2>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPreview(!preview)}
            className="flex items-center gap-1.5 text-[#888] hover:text-white text-xs border border-[#333] px-3 py-1.5 rounded transition-colors">
            {preview ? <EyeOff size={13} /> : <Eye size={13} />}
            {preview ? 'Edit' : 'Preview'}
          </button>
          <button type="button" onClick={onCancel} className="text-[#666] hover:text-white transition-colors p-1.5">
            <X size={18} />
          </button>
        </div>
      </div>

      {preview ? (
        <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded p-6">
          <p className="text-[#f5c518] text-xs uppercase tracking-widest mb-2">{form.category}</p>
          <h1 className="text-white text-2xl font-bold mb-3">{form.title || 'Untitled'}</h1>
          <p className="text-[#888] text-sm mb-4">{form.author} · {form.publishedAt}</p>
          <p className="text-[#aaa] mb-6">{form.excerpt}</p>
          <div className="text-[#ccc] text-sm whitespace-pre-wrap leading-relaxed">{form.content}</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <FieldInput label="Title *" value={form.title ?? ''} onChange={(e) => set('title', e.target.value)} required placeholder="Enter post title" />
          </div>
          {!isEdit && (
            <FieldInput label="Slug (auto-generated if blank)" value={form.slug ?? ''} onChange={(e) => set('slug', e.target.value)} placeholder="my-post-slug" />
          )}
          <FieldInput label="Author *" value={form.author ?? ''} onChange={(e) => set('author', e.target.value)} required placeholder="Name, Title, Company" />
          <FieldInput label="Category *" value={form.category ?? ''} onChange={(e) => set('category', e.target.value)} required placeholder="In-store Audio Marketing" />
          <FieldInput label="Published Date" type="date" value={form.publishedAt ?? ''} onChange={(e) => set('publishedAt', e.target.value)} />
          <FieldInput label="Tags (comma-separated)" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Retail, Audio, Marketing" />
          <div className="md:col-span-2">
            <div className="flex flex-col gap-0">
              <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">
                Excerpt * <span className="normal-case text-[#555] tracking-normal">(short summary shown on the blog listing page)</span>
              </label>
              <textarea
                value={form.excerpt ?? ''}
                onChange={(e) => set('excerpt', e.target.value)}
                required
                rows={2}
                placeholder="A short summary shown on the blog listing page"
                className="w-full bg-[#111] border border-[#333] border-b-0 text-white rounded-t px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors resize-none"
              />
              <RichBlogEditor
                value={form.content ?? ''}
                onChange={(v) => set('content', v)}
                rows={18}
              />
            </div>
          </div>
          <FieldInput label="SEO Title (optional)" value={form.seoTitle ?? ''} onChange={(e) => set('seoTitle', e.target.value)} placeholder="Defaults to post title" />
          <div className="md:col-span-2">
            <FieldTextarea label="SEO Description (optional)" value={form.seoDescription ?? ''} onChange={(e) => set('seoDescription', e.target.value)} rows={2} placeholder="Defaults to excerpt" />
          </div>
          <div className="flex items-center gap-3">
            <label className="text-[#888] text-xs uppercase tracking-widest">Status</label>
            <button type="button" onClick={() => set('published', !form.published)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.published ? 'bg-[#f5c518]' : 'bg-[#333]'}`}>
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.published ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
            <span className={`text-xs font-medium ${form.published ? 'text-[#f5c518]' : 'text-[#666]'}`}>
              {form.published ? 'Published' : 'Draft'}
            </span>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 pt-2 border-t border-[#222]">
        <button type="submit" disabled={saving}
          className="flex items-center gap-2 bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-wider px-6 py-2.5 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50">
          {saving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
          {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Publish Post'}
        </button>
        <button type="button" onClick={onCancel} className="text-[#666] hover:text-white text-sm transition-colors px-4 py-2.5">
          Cancel
        </button>
      </div>
    </form>
  );
}

// ─── Newsletter Compose Panel ──────────────────────────────────────────────────

function ComposePanel({
  post,
  activeCount,
  onSend,
  onCancel,
}: {
  post: BlogPost;
  activeCount: number;
  onSend: (opts: { customSubject: string; previewText: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const [customSubject, setCustomSubject] = useState(`WAVHub Insights: ${post.title}`);
  const [previewText, setPreviewText] = useState(post.excerpt.slice(0, 140));
  const [testEmail, setTestEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [testSending, setTestSending] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [testMsg, setTestMsg] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState('');
  const [previewLoading, setPreviewLoading] = useState(false);

  async function loadPreview() {
    setPreviewLoading(true);
    try {
      const res = await fetch(`/api/newsletter/preview?slug=${encodeURIComponent(post.slug)}`, {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json() as { html?: string; error?: string };
      if (res.ok && data.html) {
        setPreviewHtml(data.html);
        setShowPreview(true);
      }
    } finally {
      setPreviewLoading(false);
    }
  }

  async function handleSendTest(e: React.FormEvent) {
    e.preventDefault();
    if (!testEmail) return;
    setTestSending(true); setTestStatus('idle');
    try {
      const res = await fetch('/api/newsletter/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blogSlug: post.slug, blogTitle: post.title, blogExcerpt: post.excerpt,
          blogContent: post.content, blogAuthor: post.author, blogCategory: post.category,
          blogPublishedAt: post.publishedAt, blogTags: post.tags,
          customSubject, previewText, testEmail,
        }),
      });
      const data = await res.json() as { message?: string; error?: string };
      if (res.ok) { setTestStatus('ok'); setTestMsg(data.message ?? 'Test sent'); }
      else { setTestStatus('err'); setTestMsg(data.error ?? 'Failed'); }
    } finally { setTestSending(false); }
  }

  async function handleSend() {
    if (!confirm(`Send to ${activeCount} active subscriber${activeCount === 1 ? '' : 's'}?`)) return;
    setSending(true);
    try { await onSend({ customSubject, previewText }); }
    finally { setSending(false); }
  }

  return (
    <div className="flex flex-col gap-0">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white text-lg font-bold">Send Newsletter</h2>
          <p className="text-[#666] text-sm mt-0.5">Sending: <span className="text-white font-medium">{post.title}</span></p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={showPreview ? () => setShowPreview(false) : loadPreview}
            disabled={previewLoading}
            className="flex items-center gap-2 border border-[#333] text-[#aaa] hover:text-white hover:border-[#555] text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded transition-colors disabled:opacity-40"
          >
            {previewLoading ? <RefreshCw size={12} className="animate-spin" /> : <Eye size={12} />}
            {showPreview ? 'Hide Preview' : previewLoading ? 'Loading…' : 'Preview Email'}
          </button>
          <button onClick={onCancel} className="text-[#666] hover:text-white transition-colors p-1.5"><X size={18} /></button>
        </div>
      </div>

      {/* ── Two-column layout when preview is open ─────────────────────── */}
      <div className={`flex gap-6 ${showPreview ? 'flex-col xl:flex-row' : 'flex-col'}`}>

        {/* ── LEFT: Controls ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-5 flex-shrink-0" style={{ minWidth: 0, flex: showPreview ? '0 0 340px' : '1 1 auto' }}>

          {/* Recipient count */}
          <div className="flex items-center gap-3 p-4 rounded" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
            <Users size={16} className="text-[#f5c518] flex-shrink-0" />
            <div>
              <p className="text-white text-sm font-semibold">{activeCount} active subscriber{activeCount === 1 ? '' : 's'}</p>
              <p className="text-[#555] text-xs">Each will receive a personalised unsubscribe link</p>
            </div>
          </div>

          {/* Subject line */}
          <FieldInput
            label="Subject line"
            value={customSubject}
            onChange={(e) => setCustomSubject(e.target.value)}
            placeholder="WAVHub Insights: Your Post Title"
          />

          {/* Preview text */}
          <FieldInput
            label="Preview text (shown in inbox before open)"
            value={previewText}
            onChange={(e) => setPreviewText(e.target.value)}
            placeholder="A short teaser shown in the inbox…"
          />

          <div style={{ height: '1px', background: '#222' }} />

          {/* Test send */}
          <div>
            <p className="text-[#888] text-xs uppercase tracking-widest mb-3">Send a test first</p>
            <form onSubmit={handleSendTest} className="flex gap-2">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="flex-1 bg-[#111] border border-[#333] text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
              />
              <button type="submit" disabled={testSending || !testEmail}
                className="flex items-center gap-2 border border-[#333] text-[#aaa] hover:text-white hover:border-[#555] text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded transition-colors disabled:opacity-40">
                {testSending ? <RefreshCw size={12} className="animate-spin" /> : <Mail size={12} />}
                {testSending ? 'Sending…' : 'Send Test'}
              </button>
            </form>
            {testStatus === 'ok' && <p className="text-green-400 text-xs mt-2 flex items-center gap-1"><CheckCircle size={12} />{testMsg}</p>}
            {testStatus === 'err' && <p className="text-red-400 text-xs mt-2 flex items-center gap-1"><AlertCircle size={12} />{testMsg}</p>}
          </div>

          <div style={{ height: '1px', background: '#222' }} />

          {/* Send to all */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSend}
              disabled={sending || activeCount === 0}
              className="flex items-center gap-2 bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-wider px-6 py-3 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {sending
                ? <><RefreshCw size={14} className="animate-spin" />Sending…</>
                : <><Send size={14} />Send to {activeCount} subscriber{activeCount === 1 ? '' : 's'}</>}
            </button>
            <button onClick={onCancel} className="text-[#666] hover:text-white text-sm transition-colors px-4 py-3">
              Cancel
            </button>
          </div>
        </div>

        {/* ── RIGHT: Email preview ────────────────────────────────────── */}
        {showPreview && (
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-[#888] text-xs uppercase tracking-widest">Email preview — exactly what subscribers will see</p>
              <button onClick={() => setShowPreview(false)} className="text-[#555] hover:text-white transition-colors">
                <X size={14} />
              </button>
            </div>
            {/* Scaled-down iframe so the full 600px email fits in the panel */}
            <div
              className="rounded overflow-hidden"
              style={{ border: '1px solid #2a2a2a', background: '#f5f0e8', height: '700px', position: 'relative' }}
            >
              <iframe
                srcDoc={previewHtml}
                title="Email preview"
                sandbox="allow-same-origin"
                style={{
                  width: '860px',
                  height: '1000px',
                  border: 'none',
                  transformOrigin: 'top left',
                  transform: 'scale(0.72)',
                  pointerEvents: 'none',
                }}
              />
            </div>
            <p className="text-[#444] text-xs">
              Links are non-clickable in preview. Send a test email to see the live version.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { data: session, isPending } = authClient.useSession();

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [newsletterLog, setNewsletterLog] = useState<NewsletterLogEntry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [sendingSlug, setSendingSlug] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [seeded, setSeeded] = useState(false);

  // Subscriber UI state
  const [showAddSub, setShowAddSub] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubEmail, setNewSubEmail] = useState('');
  const [addingSubLoading, setAddingSubLoading] = useState(false);
  const [subSearch, setSubSearch] = useState('');
  const [subFilter, setSubFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const csvRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);

  // Blog CMS state
  const [blogView, setBlogView] = useState<BlogView>('list');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [composePost, setComposePost] = useState<BlogPost | null>(null);

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4500);
  }, []);

  useEffect(() => {
    if (!isPending && !session) navigate('/admin/login');
  }, [session, isPending, navigate]);

  useEffect(() => {
    if (session && !seeded) {
      setSeeded(true);
      fetch('/api/admin/seed', { method: 'POST' }).catch(() => {});
    }
  }, [session, seeded]);

  const fetchSubscribers = useCallback(async () => {
    const res = await fetch('/api/subscribers');
    if (res.ok) setSubscribers(((await res.json()) as { subscribers: Subscriber[] }).subscribers);
    else if (res.status === 401 || res.status === 403) navigate('/admin/login');
  }, [navigate]);

  const fetchBlogPosts = useCallback(async () => {
    const res = await fetch('/api/admin/blog-posts');
    if (res.ok) setBlogPosts(((await res.json()) as { posts: BlogPost[] }).posts);
    else if (res.status === 401 || res.status === 403) navigate('/admin/login');
  }, [navigate]);

  const fetchNewsletterLog = useCallback(async () => {
    const res = await fetch('/api/newsletter/log');
    if (res.ok) setNewsletterLog(((await res.json()) as { log: NewsletterLogEntry[] }).log);
  }, []);

  const loadAll = useCallback(async () => {
    if (!session) return;
    setLoadingData(true);
    await Promise.all([fetchSubscribers(), fetchBlogPosts(), fetchNewsletterLog()]);
    setLoadingData(false);
  }, [session, fetchSubscribers, fetchBlogPosts, fetchNewsletterLog]);

  useEffect(() => { if (session) loadAll(); }, [session, loadAll]);

  // ── Subscriber actions ──────────────────────────────────────────────────────

  async function handleDeleteSubscriber(id: number) {
    if (!confirm('Remove this subscriber?')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/subscribers/${id}`, { method: 'DELETE' });
      if (res.ok) { setSubscribers((p) => p.filter((s) => s.id !== id)); showToast('success', 'Subscriber removed'); }
      else showToast('error', 'Failed to remove subscriber');
    } finally { setDeletingId(null); }
  }

  async function handleToggleSubscriber(id: number, currentActive: boolean) {
    const newActive = !currentActive;
    // Optimistic update
    setSubscribers((p) => p.map((s) => s.id === id ? { ...s, active: newActive } : s));
    try {
      const res = await fetch(`/api/subscribers/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: newActive }),
      });
      if (res.ok) {
        showToast('success', newActive ? 'Subscriber activated — they will receive newsletters' : 'Subscriber deactivated');
      } else {
        // Revert on failure
        setSubscribers((p) => p.map((s) => s.id === id ? { ...s, active: currentActive } : s));
        showToast('error', 'Failed to update subscriber status');
      }
    } catch {
      setSubscribers((p) => p.map((s) => s.id === id ? { ...s, active: currentActive } : s));
      showToast('error', 'Failed to update subscriber status');
    }
  }

  async function handleAddSubscriber(e: React.FormEvent) {
    e.preventDefault();
    setAddingSubLoading(true);
    try {
      const res = await fetch('/api/admin/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newSubName, email: newSubEmail }),
      });
      const data = await res.json() as { error?: string };
      if (res.ok) {
        showToast('success', 'Subscriber added');
        setNewSubName(''); setNewSubEmail(''); setShowAddSub(false);
        await fetchSubscribers();
      } else {
        showToast('error', data.error ?? 'Failed to add subscriber');
      }
    } finally { setAddingSubLoading(false); }
  }

  async function handleCSVImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const res = await fetch('/api/admin/subscribers/import', {
        method: 'POST',
        headers: { 'Content-Type': 'text/csv' },
        body: text,
      });
      const data = await res.json() as { added?: number; skipped?: number; error?: string };
      if (res.ok) {
        showToast('success', `Imported ${data.added} subscriber${data.added === 1 ? '' : 's'}${data.skipped ? ` (${data.skipped} skipped)` : ''}`);
        await fetchSubscribers();
      } else {
        showToast('error', data.error ?? 'Import failed');
      }
    } finally {
      setImporting(false);
      if (csvRef.current) csvRef.current.value = '';
    }
  }

  function handleExportCSV() {
    const rows = [
      ['Name', 'Email', 'Subscribed At', 'Status', 'Source'],
      ...subscribers.map((s) => [
        s.name, s.email,
        new Date(s.subscribedAt).toLocaleDateString('en-US'),
        s.active ? 'Active' : 'Inactive',
        s.source ?? '',
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `wavhub-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click(); URL.revokeObjectURL(url);
  }

  // ── Newsletter ──────────────────────────────────────────────────────────────

  async function handleSendNewsletter(post: BlogPost, opts: { customSubject: string; previewText: string }) {
    setSendingSlug(post.slug);
    try {
      const res = await fetch('/api/newsletter/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          blogSlug: post.slug, blogTitle: post.title, blogExcerpt: post.excerpt,
          blogContent: post.content, blogAuthor: post.author, blogCategory: post.category,
          blogPublishedAt: post.publishedAt, blogTags: post.tags,
          customSubject: opts.customSubject, previewText: opts.previewText,
        }),
      });
      const data = await res.json() as { sent?: number; total?: number; message?: string; error?: string };
      if (res.ok) {
        if (data.sent === 0) showToast('error', data.message ?? 'No active subscribers to send to');
        else showToast('success', `Newsletter sent to ${data.sent} of ${data.total} subscriber${data.sent === 1 ? '' : 's'}`);
        setBlogView('list'); setComposePost(null);
        await fetchNewsletterLog();
      } else {
        showToast('error', data.error ?? 'Failed to send newsletter');
      }
    } finally { setSendingSlug(null); }
  }

  // ── Blog CMS ────────────────────────────────────────────────────────────────

  async function handleCreatePost(data: Partial<BlogPost> & { slug?: string }) {
    const res = await fetch('/api/admin/blog-posts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    });
    const json = await res.json() as { error?: string };
    if (res.ok) { showToast('success', 'Post published'); setBlogView('list'); await fetchBlogPosts(); }
    else showToast('error', json.error ?? 'Failed to create post');
  }

  async function handleUpdatePost(data: Partial<BlogPost>) {
    if (!editingPost) return;
    const res = await fetch(`/api/admin/blog-posts/${editingPost.slug}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    });
    const json = await res.json() as { error?: string };
    if (res.ok) { showToast('success', 'Post updated'); setBlogView('list'); setEditingPost(null); await fetchBlogPosts(); }
    else showToast('error', json.error ?? 'Failed to update post');
  }

  async function handleDeletePost(slug: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingSlug(slug);
    try {
      const res = await fetch(`/api/admin/blog-posts/${slug}`, { method: 'DELETE' });
      const json = await res.json() as { error?: string };
      if (res.ok) { showToast('success', 'Post deleted'); setBlogPosts((p) => p.filter((b) => b.slug !== slug)); }
      else showToast('error', json.error ?? 'Failed to delete post');
    } finally { setDeletingSlug(null); }
  }

  async function handleSignOut() {
    await authClient.signOut();
    navigate('/admin/login');
  }

  // ── Derived data ────────────────────────────────────────────────────────────

  const activeSubscriberCount = subscribers.filter((s) => s.active).length;
  const inactiveCount = subscribers.filter((s) => !s.active).length;

  // Subscriber growth: count per month (last 6 months)
  const growthData = (() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      const count = subscribers.filter((s) => {
        const sd = new Date(s.subscribedAt);
        return sd.getFullYear() === d.getFullYear() && sd.getMonth() === d.getMonth();
      }).length;
      return { label, count };
    });
  })();
  const maxGrowth = Math.max(...growthData.map((g) => g.count), 1);

  // Filtered subscribers
  const filteredSubscribers = subscribers.filter((s) => {
    const matchSearch = !subSearch ||
      s.name.toLowerCase().includes(subSearch.toLowerCase()) ||
      s.email.toLowerCase().includes(subSearch.toLowerCase());
    const matchFilter = subFilter === 'all' || (subFilter === 'active' ? s.active : !s.active);
    return matchSearch && matchFilter;
  });

  // ── Loading state ───────────────────────────────────────────────────────────

  if (isPending || !session) {
    return (
      <div className="min-h-screen bg-[#111] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#f5c518] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <>
      <Helmet>
        <title>Admin Dashboard — WAVHub</title>
        <meta name="description" content="WAVHub admin dashboard. Restricted access." />
        <link rel="canonical" href="https://wavhub.global/admin" />
        <meta name="robots" content="noindex,nofollow" />
        <meta property="og:title" content="Admin Dashboard — WAVHub" />
        <meta property="og:description" content="WAVHub admin dashboard. Restricted access." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://wavhub.global/admin" />
        <meta property="og:image" content="https://wavhub.global/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Admin Dashboard — WAVHub" />
        <meta name="twitter:description" content="WAVHub admin dashboard. Restricted access." />
        <meta name="twitter:image" content="https://wavhub.global/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://wavhub.global/admin#webpage',
          url: 'https://wavhub.global/admin',
          name: 'Admin Dashboard — WAVHub',
          description: 'WAVHub admin dashboard. Restricted access.',
          isPartOf: { '@id': 'https://wavhub.global/#website' },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      <h1 className="sr-only">WAVHub Admin Dashboard</h1>

      <div className="min-h-screen bg-[#111111] flex flex-col">

        {/* Top bar */}
        <header className="border-b border-[#f5c518]/20 px-6 py-3 flex items-center justify-between sticky top-0 z-50" style={{ background: 'linear-gradient(90deg, #0a0a0a 0%, #111111 100%)' }}>
          <div className="flex items-center gap-3">
            <img
              src="/assets/wavhub-logo-2026.png"
              alt="WAVHub"
              className="h-9 w-auto object-contain"
            />
            <div className="h-5 w-px bg-[#f5c518]/20 hidden sm:block" />
            <span className="text-[#f5c518]/60 text-xs font-semibold uppercase tracking-widest hidden sm:inline">Admin Console</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={loadAll} disabled={loadingData} className="text-[#666] hover:text-white transition-colors" title="Refresh">
              <RefreshCw size={16} className={loadingData ? 'animate-spin' : ''} />
            </button>
            <span className="text-[#555] text-sm hidden sm:inline">{session.user.email}</span>
            <button onClick={handleSignOut} className="flex items-center gap-2 text-[#888] hover:text-white text-sm transition-colors">
              <LogOut size={15} /><span className="hidden sm:inline">{admin_dashboard.nav.signOut}</span>
            </button>
          </div>
        </header>

        <Toast toast={toast} />

        <div className="flex flex-1">

          {/* Sidebar */}
          <aside className="w-56 bg-[#0d0d0d] border-r border-[#1e1e1e] flex-shrink-0 hidden md:flex flex-col pt-6">
            <nav className="flex flex-col gap-1 px-3">
              {([
                { id: 'overview', label: admin_dashboard.nav.overview, icon: BarChart2, count: null },
                { id: 'subscribers', label: admin_dashboard.nav.subscribers, icon: Users, count: activeSubscriberCount },
                { id: 'blog', label: admin_dashboard.nav.posts, icon: FileText, count: blogPosts.length },
                { id: 'campaigns', label: admin_dashboard.nav.campaigns, icon: Megaphone, count: newsletterLog.length },
                { id: 'hooks', label: 'Social Hooks', icon: Link2, count: null },
                { id: 'newsletter-log', label: 'Send History', icon: Clock, count: newsletterLog.length },
              ] as const).map((item) => (
                <button key={item.id} onClick={() => { setActiveTab(item.id); setBlogView('list'); }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded text-sm transition-colors ${activeTab === item.id ? 'bg-[#f5c518]/10 text-[#f5c518] font-semibold' : 'text-[#888] hover:text-white hover:bg-[#1a1a1a]'}`}>
                  <span className="flex items-center gap-2.5"><item.icon size={15} />{item.label}</span>
                  {item.count !== null && <span className={`text-xs px-1.5 py-0.5 rounded ${activeTab === item.id ? 'bg-[#f5c518]/20 text-[#f5c518]' : 'bg-[#222] text-[#555]'}`}>{item.count}</span>}
                </button>
              ))}
            </nav>

            {/* Sidebar stats */}
            <div className="mt-auto px-4 pb-6 pt-8 border-t border-[#1e1e1e] mt-8">
              <p className="text-[#444] text-xs uppercase tracking-widest mb-3">Quick stats</p>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#555]">Active subs</span>
                  <span className="text-[#f5c518] font-bold">{activeSubscriberCount}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#555]">Total posts</span>
                  <span className="text-white font-bold">{blogPosts.filter((p) => p.published).length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#555]">Newsletters sent</span>
                  <span className="text-white font-bold">{newsletterLog.length}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile tab bar */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-[#222] flex z-40">
            {([
              { id: 'overview', label: 'Analytics', icon: BarChart2 },
              { id: 'subscribers', label: 'Subscribers', icon: Users },
              { id: 'blog', label: 'Blog', icon: FileText },
              { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
              { id: 'hooks', label: 'Hooks', icon: Link2 },
              { id: 'newsletter-log', label: 'History', icon: Clock },
            ] as const).map((item) => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setBlogView('list'); }}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${activeTab === item.id ? 'text-[#f5c518]' : 'text-[#555]'}`}>
                <item.icon size={18} />{item.label}
              </button>
            ))}
          </div>

          {/* Main content */}
          <main className="flex-1 p-6 pb-24 md:pb-6 overflow-auto">

            {/* ── SUBSCRIBERS TAB ─────────────────────────────────────────── */}
            {/* ── OVERVIEW / ANALYTICS TAB ────────────────────────────────── */}
            {activeTab === 'overview' && (
              <AnalyticsOverview />
            )}

            {/* ── SUBSCRIBERS TAB ─────────────────────────────────────────── */}
            {activeTab === 'subscribers' && (
              <div>

                {/* Stats row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                  <StatCard label="Active" value={activeSubscriberCount} accent />
                  <StatCard label="Total" value={subscribers.length} />
                  <StatCard label="Inactive" value={inactiveCount} />
                  <StatCard label="Newsletters sent" value={newsletterLog.length} />
                </div>

                {/* Growth chart */}
                {subscribers.length > 0 && (
                  <div className="mb-8 p-5 rounded" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp size={14} className="text-[#f5c518]" />
                      <p className="text-xs font-bold uppercase tracking-widest text-[#555]">New subscribers — last 6 months</p>
                    </div>
                    <div className="flex items-end gap-2 h-16">
                      {growthData.map((g) => (
                        <div key={g.label} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full rounded-sm transition-all"
                            style={{
                              height: `${Math.max(4, (g.count / maxGrowth) * 48)}px`,
                              background: g.count > 0 ? '#f5c518' : '#2a2a2a',
                            }}
                          />
                          <span className="text-[10px] text-[#444]">{g.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 flex-1">
                    {/* Search */}
                    <div className="relative flex-1 max-w-xs">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555]" />
                      <input
                        value={subSearch}
                        onChange={(e) => setSubSearch(e.target.value)}
                        placeholder="Search name or email…"
                        className="w-full bg-[#111] border border-[#333] text-white rounded pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[#f5c518] transition-colors"
                      />
                    </div>
                    {/* Filter */}
                    <div className="flex items-center gap-1">
                      {(['all', 'active', 'inactive'] as const).map((f) => (
                        <button key={f} onClick={() => setSubFilter(f)}
                          className="px-3 py-1.5 text-xs font-semibold rounded transition-colors capitalize"
                          style={{
                            background: subFilter === f ? '#f5c518' : 'transparent',
                            color: subFilter === f ? '#111' : '#666',
                            border: subFilter === f ? '1px solid #f5c518' : '1px solid #2a2a2a',
                          }}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={handleExportCSV} disabled={subscribers.length === 0}
                      className="flex items-center gap-2 border border-[#333] text-[#aaa] hover:text-white hover:border-[#555] text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded transition-colors disabled:opacity-30">
                      <Download size={12} />Export CSV
                    </button>
                    <input ref={csvRef} type="file" accept=".csv,text/csv" className="hidden" onChange={handleCSVImport} />
                    <button onClick={() => csvRef.current?.click()} disabled={importing}
                      className="flex items-center gap-2 border border-[#333] text-[#aaa] hover:text-white hover:border-[#555] text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded transition-colors disabled:opacity-50">
                      {importing ? <RefreshCw size={12} className="animate-spin" /> : <Upload size={12} />}
                      {importing ? 'Importing…' : 'Import CSV'}
                    </button>
                    <button onClick={() => setShowAddSub(!showAddSub)}
                      className="flex items-center gap-2 bg-[#f5c518] text-[#111] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded hover:bg-[#e6b800] transition-colors">
                      <Plus size={12} />Add
                    </button>
                  </div>
                </div>

                {/* CSV hint */}
                <div className="mb-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded px-4 py-3 text-xs text-[#555]">
                  CSV format: <code className="text-[#f5c518]">name,email</code> — the <code className="text-[#f5c518]">email</code> column is required; <code className="text-[#f5c518]">name</code> is optional. Header row required. Existing active subscribers are skipped; inactive ones are re-activated.
                </div>

                {/* Add subscriber form */}
                {showAddSub && (
                  <form onSubmit={handleAddSubscriber} className="bg-[#1a1a1a] border border-[#f5c518]/30 rounded p-5 mb-5 flex flex-col sm:flex-row gap-3 items-end">
                    <div className="flex-1">
                      <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">Name</label>
                      <input value={newSubName} onChange={(e) => setNewSubName(e.target.value)} required placeholder="Full name"
                        className="w-full bg-[#111] border border-[#333] text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">Email</label>
                      <input type="email" value={newSubEmail} onChange={(e) => setNewSubEmail(e.target.value)} required placeholder="email@example.com"
                        className="w-full bg-[#111] border border-[#333] text-white rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors" />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" disabled={addingSubLoading}
                        className="bg-[#f5c518] text-[#111] font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50">
                        {addingSubLoading ? 'Adding…' : 'Add'}
                      </button>
                      <button type="button" onClick={() => setShowAddSub(false)} className="text-[#666] hover:text-white px-3 py-2.5 transition-colors">
                        <X size={16} />
                      </button>
                    </div>
                  </form>
                )}

                {/* Subscriber table */}
                {filteredSubscribers.length === 0 ? (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-12 text-center">
                    <Users size={32} className="text-[#333] mx-auto mb-3" />
                    <p className="text-[#666] text-sm">
                      {subSearch || subFilter !== 'all' ? 'No subscribers match your filter.' : 'No subscribers yet.'}
                    </p>
                  </div>
                ) : (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded overflow-hidden">
                    <div className="px-5 py-2.5 border-b border-[#222] flex items-center justify-between">
                      <span className="text-[#555] text-xs">{filteredSubscribers.length} of {subscribers.length} shown</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-[#2a2a2a]">
                            {['Name', 'Email', 'Subscribed', 'Source', 'Status', ''].map((h) => (
                              <th key={h} className={`text-left text-[#555] text-xs uppercase tracking-widest px-5 py-3 font-medium ${h === 'Subscribed' || h === 'Source' ? 'hidden sm:table-cell' : ''}`}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSubscribers.map((sub) => (
                            <tr key={sub.id} className="border-b border-[#1e1e1e] hover:bg-[#222] transition-colors">
                              <td className="px-5 py-3.5 text-white font-medium">{sub.name}</td>
                              <td className="px-5 py-3.5 text-[#aaa]">{sub.email}</td>
                              <td className="px-5 py-3.5 text-[#666] hidden sm:table-cell">
                                {new Date(sub.subscribedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                              </td>
                              <td className="px-5 py-3.5 text-[#555] text-xs hidden sm:table-cell capitalize">{sub.source ?? '—'}</td>
                              <td className="px-5 py-3.5">
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sub.active ? 'bg-green-900/40 text-green-400' : 'bg-[#333] text-[#666]'}`}>
                                  {sub.active ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleToggleSubscriber(sub.id, sub.active)}
                                    title={sub.active ? 'Deactivate — stop receiving newsletters' : 'Activate — start receiving newsletters'}
                                    className="text-xs font-semibold px-2.5 py-1 rounded transition-colors"
                                    style={{
                                      background: sub.active ? 'transparent' : '#f5c518',
                                      color: sub.active ? '#555' : '#111',
                                      border: sub.active ? '1px solid #2a2a2a' : '1px solid #f5c518',
                                    }}
                                  >
                                    {sub.active ? 'Deactivate' : 'Activate'}
                                  </button>
                                  <button onClick={() => handleDeleteSubscriber(sub.id)} disabled={deletingId === sub.id}
                                    className="text-[#555] hover:text-red-400 transition-colors disabled:opacity-40" title="Remove">
                                    <Trash2 size={15} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── BLOG TAB ─────────────────────────────────────────────────── */}
            {activeTab === 'blog' && (
              <div>
                {blogView === 'list' && (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-white text-xl font-bold">{admin_dashboard.posts.headline}</h2>
                        <p className="text-[#666] text-sm mt-0.5">Create, edit, and send posts as newsletters</p>
                      </div>
                      <button onClick={() => { setEditingPost(null); setBlogView('new'); }}
                        className="flex items-center gap-2 bg-[#f5c518] text-[#111] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded hover:bg-[#e6b800] transition-colors">
                        <Plus size={12} />New Post
                      </button>
                    </div>

                    {blogPosts.length === 0 ? (
                      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-12 text-center">
                        <FileText size={32} className="text-[#333] mx-auto mb-3" />
                        <p className="text-[#666] text-sm">No blog posts yet.</p>
                        <button onClick={() => setBlogView('new')} className="mt-4 text-[#f5c518] text-sm hover:underline">Create your first post →</button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        {blogPosts.map((post) => {
                          const alreadySent = newsletterLog.some((l) => l.blogSlug === post.slug);
                          return (
                            <div key={post.slug} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                  <span className="text-[#f5c518] text-xs font-semibold uppercase tracking-wider">{post.category}</span>
                                  {!post.published && <span className="text-xs bg-[#333] text-[#888] px-2 py-0.5 rounded-full">Draft</span>}
                                  {alreadySent && <span className="text-xs bg-green-900/30 text-green-500 px-2 py-0.5 rounded-full flex items-center gap-1"><CheckCircle size={10} />Sent</span>}
                                </div>
                                <h3 className="text-white font-semibold text-base leading-snug truncate">{post.title}</h3>
                                <p className="text-[#666] text-xs mt-1">{post.author} · {new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                              </div>
                              <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                                <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"
                                  className="text-[#555] hover:text-white transition-colors p-1.5" title="View post">
                                  <ChevronRight size={16} />
                                </a>
                                <button onClick={() => { setEditingPost(post); setBlogView('edit'); }}
                                  className="flex items-center gap-1.5 border border-[#333] text-[#aaa] hover:text-white hover:border-[#555] text-xs px-3 py-1.5 rounded transition-colors">
                                  <Edit2 size={12} />Edit
                                </button>
                                <button onClick={() => handleDeletePost(post.slug, post.title)} disabled={deletingSlug === post.slug}
                                  className="text-[#555] hover:text-red-400 transition-colors p-1.5 disabled:opacity-40" title="Delete post">
                                  {deletingSlug === post.slug ? <RefreshCw size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                </button>
                                <button
                                  onClick={() => { setComposePost(post); setBlogView('compose'); }}
                                  disabled={sendingSlug === post.slug}
                                  className="flex items-center gap-2 bg-[#f5c518] text-[#111] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                  {sendingSlug === post.slug ? <><RefreshCw size={12} className="animate-spin" />Sending…</> : <><Send size={12} />Send Newsletter</>}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}

                {blogView === 'new' && (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-6">
                    <BlogPostForm initial={{}} onSave={handleCreatePost} onCancel={() => setBlogView('list')} isEdit={false} />
                  </div>
                )}

                {blogView === 'edit' && editingPost && (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-6">
                    <BlogPostForm initial={editingPost} onSave={handleUpdatePost} onCancel={() => { setBlogView('list'); setEditingPost(null); }} isEdit={true} />
                  </div>
                )}

                {blogView === 'compose' && composePost && (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-6">
                    <ComposePanel
                      post={composePost}
                      activeCount={activeSubscriberCount}
                      onSend={(opts) => handleSendNewsletter(composePost, opts)}
                      onCancel={() => { setBlogView('list'); setComposePost(null); }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* ── CAMPAIGNS TAB ───────────────────────────────────────────── */}
            {activeTab === 'campaigns' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-white text-xl font-bold">{admin_dashboard.campaigns.headline}</h2>
                  <p className="text-[#666] text-sm mt-0.5">Create and send standalone email campaigns with attachments</p>
                </div>
                <CampaignComposer
                  activeCount={activeSubscriberCount}
                  onSent={fetchNewsletterLog}
                />
              </div>
            )}

            {/* ── HOOKS TAB ────────────────────────────────────────────────── */}
            {activeTab === 'hooks' && (
              <HooksTab
                blogPosts={blogPosts.map((p) => ({ slug: p.slug, title: p.title }))}
              />
            )}

            {/* ── NEWSLETTER LOG TAB ───────────────────────────────────────── */}
            {activeTab === 'newsletter-log' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-white text-xl font-bold">Send History</h2>
                  <p className="text-[#666] text-sm mt-0.5">Record of all newsletters sent</p>
                </div>

                {/* Summary stats */}
                {newsletterLog.length > 0 && (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                    <StatCard label="Total sends" value={newsletterLog.length} />
                    <StatCard label="Total delivered" value={newsletterLog.reduce((a, l) => a + l.recipientCount, 0)} accent />
                    <StatCard
                      label="Avg per send"
                      value={newsletterLog.length > 0 ? Math.round(newsletterLog.reduce((a, l) => a + l.recipientCount, 0) / newsletterLog.length) : 0}
                    />
                  </div>
                )}

                {newsletterLog.length === 0 ? (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded p-12 text-center">
                    <Clock size={32} className="text-[#333] mx-auto mb-3" />
                    <p className="text-[#666] text-sm">No newsletters sent yet.</p>
                  </div>
                ) : (
                  <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded overflow-hidden">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-[#2a2a2a]">
                          {['Post', 'Sent', 'Recipients', 'Sent by'].map((h) => (
                            <th key={h} className={`text-left text-[#555] text-xs uppercase tracking-widest px-5 py-3 font-medium ${h === 'Sent' || h === 'Sent by' ? 'hidden sm:table-cell' : ''}`}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {newsletterLog.map((entry) => (
                          <tr key={entry.id} className="border-b border-[#1e1e1e] hover:bg-[#222] transition-colors">
                            <td className="px-5 py-3.5">
                              <p className="text-white font-medium leading-snug">{entry.blogTitle}</p>
                              <p className="text-[#555] text-xs mt-0.5">/blog/{entry.blogSlug}</p>
                            </td>
                            <td className="px-5 py-3.5 text-[#666] hidden sm:table-cell">
                              {new Date(entry.sentAt).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="flex items-center gap-1.5 text-[#aaa]">
                                <Mail size={13} className="text-[#f5c518]" />{entry.recipientCount}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-[#555] text-xs hidden sm:table-cell capitalize">{entry.sentBy ?? '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </main>
        </div>
      </div>
    </>
  );
}
