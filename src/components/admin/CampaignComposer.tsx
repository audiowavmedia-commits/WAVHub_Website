/**
 * CampaignComposer
 * Standalone email marketing campaign builder for the WAVHub admin panel.
 * Supports: subject line, preview text, rich HTML body, and file attachments
 * (PDFs, images, posters) sent to all active subscribers.
 */
import { useState, useRef } from 'react';
import {
  Send, Paperclip, ImageIcon, FileText, RefreshCw,
  CheckCircle, AlertCircle, Mail, Eye, EyeOff, Trash2, Plus, Megaphone,
} from 'lucide-react';

interface AttachmentFile {
  id: string;
  name: string;
  size: number;
  type: string;
  dataUrl: string; // base64 data URL
}

interface CampaignComposerProps {
  activeCount: number;
  onSent: () => void;
}

const MAX_ATTACHMENT_MB = 8;
const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(type: string) {
  if (type.startsWith('image/')) return <ImageIcon size={14} className="text-[#b6f518]" />;
  if (type === 'application/pdf') return <FileText size={14} className="text-[#f5c518]" />;
  return <Paperclip size={14} className="text-[#888]" />;
}

export default function CampaignComposer({ activeCount, onSent }: CampaignComposerProps) {
  const [subject, setSubject] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [body, setBody] = useState('');
  const [testEmail, setTestEmail] = useState('');
  const [attachments, setAttachments] = useState<AttachmentFile[]>([]);
  const [sending, setSending] = useState(false);
  const [testSending, setTestSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [testStatus, setTestStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // ── Attachment handling ──────────────────────────────────────────────────────
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const errors: string[] = [];

    files.forEach((file) => {
      if (file.size > MAX_ATTACHMENT_BYTES) {
        errors.push(`${file.name} exceeds ${MAX_ATTACHMENT_MB} MB limit`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setAttachments((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            name: file.name,
            size: file.size,
            type: file.type || 'application/octet-stream',
            dataUrl: reader.result as string,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });

    if (errors.length) alert(errors.join('\n'));
    if (fileRef.current) fileRef.current.value = '';
  }

  function removeAttachment(id: string) {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  }

  // ── Build payload ────────────────────────────────────────────────────────────
  function buildPayload(overrideTestEmail?: string) {
    return {
      subject,
      previewText,
      body,
      testEmail: overrideTestEmail,
      attachments: attachments.map((a) => ({
        filename: a.name,
        contentType: a.type,
        // strip the data:...;base64, prefix — server expects raw base64
        data: a.dataUrl.split(',')[1] ?? '',
      })),
    };
  }

  // ── Send test ────────────────────────────────────────────────────────────────
  async function handleSendTest(e: React.FormEvent) {
    e.preventDefault();
    if (!testEmail || !subject || !body) return;
    setTestSending(true); setTestStatus(null);
    try {
      const res = await fetch('/api/newsletter/campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(testEmail)),
      });
      const data = await res.json() as { message?: string; error?: string };
      if (res.ok) setTestStatus({ type: 'ok', msg: data.message ?? `Test sent to ${testEmail}` });
      else setTestStatus({ type: 'err', msg: data.error ?? 'Test failed' });
    } catch {
      setTestStatus({ type: 'err', msg: 'Network error' });
    } finally {
      setTestSending(false);
    }
  }

  // ── Send to all ──────────────────────────────────────────────────────────────
  async function handleSend() {
    if (!subject.trim() || !body.trim()) {
      setStatus({ type: 'err', msg: 'Subject and body are required.' });
      return;
    }
    if (!confirm(`Send this campaign to ${activeCount} active subscriber${activeCount === 1 ? '' : 's'}?`)) return;
    setSending(true); setStatus(null);
    try {
      const res = await fetch('/api/newsletter/campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });
      const data = await res.json() as { sent?: number; total?: number; error?: string; message?: string };
      if (res.ok && data.sent !== undefined) {
        setStatus({ type: 'ok', msg: `Campaign sent to ${data.sent} of ${data.total} subscribers.` });
        onSent();
      } else {
        setStatus({ type: 'err', msg: data.error ?? 'Send failed' });
      }
    } catch {
      setStatus({ type: 'err', msg: 'Network error — please try again.' });
    } finally {
      setSending(false);
    }
  }

  const totalAttachmentSize = attachments.reduce((s, a) => s + a.size, 0);
  const canSend = subject.trim().length > 0 && body.trim().length > 0 && !sending;

  // ── Preview HTML ─────────────────────────────────────────────────────────────
  const previewHtml = `
    <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#fff;padding:32px 24px;border-radius:8px;">
      <img src="/assets/wavhub-logo-2026.png" alt="WAVHub" style="height:40px;margin-bottom:24px;" />
      <div style="white-space:pre-wrap;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.85);">${body.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      ${attachments.length > 0 ? `<div style="margin-top:24px;padding-top:16px;border-top:1px solid #333;font-size:12px;color:#888;">📎 ${attachments.length} attachment${attachments.length > 1 ? 's' : ''}: ${attachments.map((a) => a.name).join(', ')}</div>` : ''}
      <div style="margin-top:32px;padding-top:16px;border-top:1px solid #222;font-size:11px;color:#555;">You received this because you subscribed to WAVHub Insights. <a href="#" style="color:#f5c518;">Unsubscribe</a></div>
    </div>`;

  return (
    <div className="flex flex-col gap-6 max-w-3xl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white text-lg font-bold flex items-center gap-2">
            <Megaphone size={18} className="text-[#f5c518]" />
            New Campaign
          </h2>
          <p className="text-[#555] text-sm mt-0.5">
            Sending to <span className="text-[#f5c518] font-semibold">{activeCount}</span> active subscriber{activeCount === 1 ? '' : 's'}
          </p>
        </div>
        <button
          onClick={() => setShowPreview((v) => !v)}
          className="flex items-center gap-2 text-xs text-[#888] hover:text-white border border-[#2a2a2a] hover:border-[#444] px-3 py-2 rounded transition-colors"
        >
          {showPreview ? <EyeOff size={13} /> : <Eye size={13} />}
          {showPreview ? 'Hide preview' : 'Preview'}
        </button>
      </div>

      {/* Status banner */}
      {status && (
        <div className={`flex items-start gap-3 px-4 py-3 rounded border text-sm ${status.type === 'ok' ? 'bg-[#b6f518]/10 border-[#b6f518]/30 text-[#b6f518]' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {status.type === 'ok' ? <CheckCircle size={15} className="mt-0.5 flex-shrink-0" /> : <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />}
          {status.msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── Left: Compose ─────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Subject */}
          <div>
            <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">Subject line <span className="text-red-400">*</span></label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. WAVHub Q3 Campaign Update"
              maxLength={150}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] focus:border-[#f5c518] text-white rounded px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[#444]"
            />
            <p className="text-[#444] text-xs mt-1 text-right">{subject.length}/150</p>
          </div>

          {/* Preview text */}
          <div>
            <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">Preview text <span className="text-[#444]">(inbox snippet)</span></label>
            <input
              value={previewText}
              onChange={(e) => setPreviewText(e.target.value)}
              placeholder="Short teaser shown in inbox before opening…"
              maxLength={200}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] focus:border-[#f5c518] text-white rounded px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[#444]"
            />
          </div>

          {/* Body */}
          <div>
            <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">Message body <span className="text-red-400">*</span></label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={"Write your campaign message here.\n\nYou can use plain text or basic HTML.\n\nExample:\n<b>Big news from WAVHub!</b>\n\nWe're excited to announce..."}
              rows={14}
              className="w-full bg-[#0d0d0d] border border-[#2a2a2a] focus:border-[#f5c518] text-white rounded px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-[#333] resize-y font-mono leading-relaxed"
            />
            <p className="text-[#444] text-xs mt-1">Plain text or HTML. Images and PDFs go in attachments below.</p>
          </div>

          {/* Attachments */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[#888] text-xs uppercase tracking-widest">Attachments</label>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 text-xs text-[#f5c518] hover:text-white border border-[#f5c518]/30 hover:border-[#f5c518] px-3 py-1.5 rounded transition-colors"
              >
                <Plus size={12} /> Add file
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.svg"
              className="hidden"
              onChange={handleFileChange}
            />

            {attachments.length === 0 ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full border border-dashed border-[#2a2a2a] hover:border-[#f5c518]/40 rounded-lg py-6 flex flex-col items-center gap-2 text-[#444] hover:text-[#888] transition-colors"
              >
                <Paperclip size={20} />
                <span className="text-xs">Drop PDFs, posters, or images here</span>
                <span className="text-xs text-[#333]">Max {MAX_ATTACHMENT_MB} MB per file</span>
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                {attachments.map((a) => (
                  <div key={a.id} className="flex items-center gap-3 bg-[#0d0d0d] border border-[#2a2a2a] rounded px-3 py-2.5">
                    {fileIcon(a.type)}
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium truncate">{a.name}</p>
                      <p className="text-[#555] text-xs">{formatBytes(a.size)}</p>
                    </div>
                    <button onClick={() => removeAttachment(a.id)} className="text-[#444] hover:text-red-400 transition-colors p-1">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 text-xs text-[#555] hover:text-[#888] py-1 transition-colors"
                >
                  <Plus size={12} /> Add another file
                </button>
                <p className="text-[#444] text-xs">Total: {formatBytes(totalAttachmentSize)}</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Preview + Test + Send ──────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Email preview */}
          {showPreview && (
            <div>
              <p className="text-[#888] text-xs uppercase tracking-widest mb-2">Email preview</p>
              <div className="rounded-lg overflow-hidden border border-[#2a2a2a]">
                {/* Fake email chrome */}
                <div className="bg-[#1a1a1a] px-4 py-2.5 border-b border-[#2a2a2a]">
                  <p className="text-[#555] text-xs"><span className="text-[#888]">From:</span> WAVHub Insights</p>
                  <p className="text-[#555] text-xs"><span className="text-[#888]">Subject:</span> <span className="text-white">{subject || '(no subject)'}</span></p>
                  {previewText && <p className="text-[#444] text-xs truncate">{previewText}</p>}
                </div>
                <div
                  className="bg-[#111] p-4 max-h-80 overflow-y-auto text-xs"
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              </div>
            </div>
          )}

          {/* Test send */}
          <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-4">
            <p className="text-[#888] text-xs uppercase tracking-widest mb-3">Send test email</p>
            <form onSubmit={handleSendTest} className="flex gap-2">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-[#111] border border-[#333] focus:border-[#f5c518] text-white rounded px-3 py-2 text-sm outline-none transition-colors placeholder:text-[#444]"
              />
              <button
                type="submit"
                disabled={testSending || !testEmail || !subject || !body}
                className="flex items-center gap-1.5 bg-[#1a1a1a] border border-[#333] hover:border-[#f5c518] text-[#888] hover:text-white text-xs font-semibold px-3 py-2 rounded transition-colors disabled:opacity-40"
              >
                {testSending ? <RefreshCw size={12} className="animate-spin" /> : <Mail size={12} />}
                Test
              </button>
            </form>
            {testStatus && (
              <p className={`text-xs mt-2 flex items-center gap-1.5 ${testStatus.type === 'ok' ? 'text-[#b6f518]' : 'text-red-400'}`}>
                {testStatus.type === 'ok' ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                {testStatus.msg}
              </p>
            )}
          </div>

          {/* Campaign summary */}
          <div className="bg-[#0d0d0d] border border-[#2a2a2a] rounded-lg p-4 flex flex-col gap-3">
            <p className="text-[#888] text-xs uppercase tracking-widest">Campaign summary</p>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#555]">Recipients</span>
                <span className="text-[#f5c518] font-bold">{activeCount} active subscribers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#555]">Subject</span>
                <span className="text-white truncate max-w-[160px]">{subject || '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#555]">Attachments</span>
                <span className="text-white">{attachments.length > 0 ? `${attachments.length} file${attachments.length > 1 ? 's' : ''} (${formatBytes(totalAttachmentSize)})` : 'None'}</span>
              </div>
            </div>
          </div>

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!canSend}
            className="w-full flex items-center justify-center gap-2 bg-[#f5c518] hover:bg-[#e6b800] text-[#111] font-bold text-sm uppercase tracking-wider py-3.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {sending ? (
              <><RefreshCw size={15} className="animate-spin" /> Sending…</>
            ) : (
              <><Send size={15} /> Send Campaign</>
            )}
          </button>
          {!canSend && !sending && (
            <p className="text-[#444] text-xs text-center -mt-2">Subject and body are required before sending.</p>
          )}
        </div>
      </div>
    </div>
  );
}
