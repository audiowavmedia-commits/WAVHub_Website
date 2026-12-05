/**
 * RichBlogEditor
 * A markdown textarea enhanced with a toolbar for:
 *  - Image upload (uploads to /api/blog/upload-image, inserts ![alt](url))
 *  - Bar chart builder (inserts :::barchart … ::: fenced block)
 *  - Pie chart builder (inserts :::piechart … ::: fenced block)
 *  - Heading / bold / italic / blockquote / list shortcuts
 */
import { useRef, useState } from 'react';
import {
  Image, BarChart2, PieChart, Bold, Italic, Heading2,
  Quote, List, Loader2, X, Plus, Trash2, Check,
} from 'lucide-react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}

// ── Chart builder modals ─────────────────────────────────────────────────────

interface BarRow { label: string; value: string; color: string; }
interface PieSlice { label: string; value: string; color: string; }

const PALETTE = [
  '#f5c518', '#b6f518', '#1848f5', '#ff6b35', '#7ed957',
  '#e040fb', '#00bcd4', '#ff5252', '#69f0ae', '#ffab40',
];

function BarChartModal({ onInsert, onClose }: { onInsert: (md: string) => void; onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState('');
  const [rows, setRows] = useState<BarRow[]>([
    { label: 'Category A', value: '42', color: PALETTE[0] },
    { label: 'Category B', value: '28', color: PALETTE[1] },
    { label: 'Category C', value: '65', color: PALETTE[2] },
  ]);

  function addRow() {
    setRows((r) => [...r, { label: '', value: '', color: PALETTE[r.length % PALETTE.length] }]);
  }
  function removeRow(i: number) { setRows((r) => r.filter((_, idx) => idx !== i)); }
  function updateRow(i: number, field: keyof BarRow, val: string) {
    setRows((r) => r.map((row, idx) => idx === i ? { ...row, [field]: val } : row));
  }

  function handleInsert() {
    const lines = [
      `:::barchart`,
      title ? `title: ${title}` : '',
      unit ? `unit: ${unit}` : '',
      ...rows.filter((r) => r.label && r.value).map((r) => `${r.label} | ${r.value} | ${r.color}`),
      `:::`,
    ].filter((l) => l !== '');
    onInsert(lines.join('\n'));
    onClose();
  }

  return (
    <Modal title="Insert Bar Chart" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <ModalField label="Chart title (optional)">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Monthly Reach" className={inputCls} />
          </ModalField>
          <ModalField label="Unit label (optional)">
            <input value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="e.g. Listeners" className={inputCls} />
          </ModalField>
        </div>

        <div>
          <p className="text-[#888] text-xs uppercase tracking-widest mb-2">Data rows</p>
          <div className="flex flex-col gap-2">
            {rows.map((row, i) => (
              <div key={i} className="flex items-center gap-2">
                <input value={row.label} onChange={(e) => updateRow(i, 'label', e.target.value)}
                  placeholder="Label" className={`${inputCls} flex-1`} />
                <input value={row.value} onChange={(e) => updateRow(i, 'value', e.target.value)}
                  placeholder="Value" type="number" className={`${inputCls} w-24`} />
                <input type="color" value={row.color} onChange={(e) => updateRow(i, 'color', e.target.value)}
                  className="w-9 h-9 rounded cursor-pointer border border-[#333] bg-[#111] p-0.5" />
                <button onClick={() => removeRow(i)} className="text-[#555] hover:text-red-400 transition-colors p-1">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={addRow} className="mt-2 flex items-center gap-1.5 text-[#f5c518] text-xs hover:underline">
            <Plus size={12} />Add row
          </button>
        </div>

        {/* Live mini-preview */}
        {rows.some((r) => r.label && r.value) && (
          <div className="bg-[#0d0d0d] rounded p-4 border border-[#2a2a2a]">
            {title && <p className="text-white text-xs font-bold mb-3 text-center">{title}</p>}
            <div className="flex flex-col gap-1.5">
              {rows.filter((r) => r.label && r.value).map((r, i) => {
                const max = Math.max(...rows.filter((x) => x.value).map((x) => parseFloat(x.value) || 0), 1);
                const pct = Math.max(4, ((parseFloat(r.value) || 0) / max) * 100);
                return (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-[#888] text-xs w-24 truncate text-right">{r.label}</span>
                    <div className="flex-1 bg-[#1a1a1a] rounded-sm h-5 overflow-hidden">
                      <div className="h-full rounded-sm flex items-center px-2" style={{ width: `${pct}%`, background: r.color }}>
                        <span className="text-[10px] font-bold text-black truncate">{r.value}{unit ? ` ${unit}` : ''}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2 border-t border-[#222]">
          <button onClick={handleInsert} disabled={!rows.some((r) => r.label && r.value)}
            className="flex items-center gap-2 bg-[#f5c518] text-[#111] font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-40">
            <Check size={13} />Insert Chart
          </button>
          <button onClick={onClose} className="text-[#666] hover:text-white text-sm px-4 py-2.5 transition-colors">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}

function PieChartModal({ onInsert, onClose }: { onInsert: (md: string) => void; onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [slices, setSlices] = useState<PieSlice[]>([
    { label: 'Segment A', value: '40', color: PALETTE[0] },
    { label: 'Segment B', value: '30', color: PALETTE[1] },
    { label: 'Segment C', value: '20', color: PALETTE[2] },
    { label: 'Segment D', value: '10', color: PALETTE[3] },
  ]);

  function addSlice() {
    setSlices((s) => [...s, { label: '', value: '', color: PALETTE[s.length % PALETTE.length] }]);
  }
  function removeSlice(i: number) { setSlices((s) => s.filter((_, idx) => idx !== i)); }
  function updateSlice(i: number, field: keyof PieSlice, val: string) {
    setSlices((s) => s.map((sl, idx) => idx === i ? { ...sl, [field]: val } : sl));
  }

  function handleInsert() {
    const lines = [
      `:::piechart`,
      title ? `title: ${title}` : '',
      ...slices.filter((s) => s.label && s.value).map((s) => `${s.label} | ${s.value} | ${s.color}`),
      `:::`,
    ].filter((l) => l !== '');
    onInsert(lines.join('\n'));
    onClose();
  }

  // Build SVG pie preview
  const validSlices = slices.filter((s) => s.label && parseFloat(s.value) > 0);
  const total = validSlices.reduce((a, s) => a + parseFloat(s.value), 0);

  function buildPiePath(startAngle: number, endAngle: number, r = 60, cx = 70, cy = 70) {
    const toRad = (deg: number) => (deg - 90) * (Math.PI / 180);
    const x1 = cx + r * Math.cos(toRad(startAngle));
    const y1 = cy + r * Math.sin(toRad(startAngle));
    const x2 = cx + r * Math.cos(toRad(endAngle));
    const y2 = cy + r * Math.sin(toRad(endAngle));
    const large = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  }

  let cumAngle = 0;
  const paths = validSlices.map((s) => {
    const angle = (parseFloat(s.value) / total) * 360;
    const path = buildPiePath(cumAngle, cumAngle + angle);
    cumAngle += angle;
    return { ...s, path };
  });

  return (
    <Modal title="Insert Pie Chart" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <ModalField label="Chart title (optional)">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Audience Split" className={inputCls} />
        </ModalField>

        <div>
          <p className="text-[#888] text-xs uppercase tracking-widest mb-2">Slices</p>
          <div className="flex flex-col gap-2">
            {slices.map((sl, i) => (
              <div key={i} className="flex items-center gap-2">
                <input value={sl.label} onChange={(e) => updateSlice(i, 'label', e.target.value)}
                  placeholder="Label" className={`${inputCls} flex-1`} />
                <input value={sl.value} onChange={(e) => updateSlice(i, 'value', e.target.value)}
                  placeholder="Value" type="number" className={`${inputCls} w-24`} />
                <input type="color" value={sl.color} onChange={(e) => updateSlice(i, 'color', e.target.value)}
                  className="w-9 h-9 rounded cursor-pointer border border-[#333] bg-[#111] p-0.5" />
                <button onClick={() => removeSlice(i)} className="text-[#555] hover:text-red-400 transition-colors p-1">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={addSlice} className="mt-2 flex items-center gap-1.5 text-[#f5c518] text-xs hover:underline">
            <Plus size={12} />Add slice
          </button>
        </div>

        {/* SVG pie preview */}
        {paths.length > 0 && (
          <div className="bg-[#0d0d0d] rounded p-4 border border-[#2a2a2a] flex flex-col items-center gap-3">
            {title && <p className="text-white text-xs font-bold">{title}</p>}
            <div className="flex items-center gap-6">
              <svg width="140" height="140" viewBox="0 0 140 140">
                {paths.map((p, i) => (
                  <path key={i} d={p.path} fill={p.color} stroke="#0d0d0d" strokeWidth="1.5" />
                ))}
              </svg>
              <div className="flex flex-col gap-1.5">
                {paths.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: p.color }} />
                    <span className="text-[#ccc] text-xs">{p.label}</span>
                    <span className="text-[#888] text-xs ml-1">
                      {((parseFloat(p.value) / total) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2 border-t border-[#222]">
          <button onClick={handleInsert} disabled={!validSlices.length}
            className="flex items-center gap-2 bg-[#f5c518] text-[#111] font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-40">
            <Check size={13} />Insert Chart
          </button>
          <button onClick={onClose} className="text-[#666] hover:text-white text-sm px-4 py-2.5 transition-colors">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}

// ── Shared modal shell ────────────────────────────────────────────────────────

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.85)' }}>
      <div className="w-full max-w-lg bg-[#1a1a1a] border border-[#333] rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a2a2a]">
          <h3 className="text-white font-bold text-sm">{title}</h3>
          <button onClick={onClose} className="text-[#666] hover:text-white transition-colors"><X size={16} /></button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ModalField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[#888] text-xs uppercase tracking-widest mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputCls = 'bg-[#111] border border-[#333] text-white rounded px-3 py-2 text-sm focus:outline-none focus:border-[#f5c518] transition-colors w-full';

// ── Main editor ───────────────────────────────────────────────────────────────

export default function RichBlogEditor({ value, onChange, rows = 18 }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [showBarChart, setShowBarChart] = useState(false);
  const [showPieChart, setShowPieChart] = useState(false);

  // Insert text at cursor position
  function insertAtCursor(before: string, after = '', placeholder = '') {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = value.slice(start, end) || placeholder;
    const newVal = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(newVal);
    // Restore cursor
    requestAnimationFrame(() => {
      ta.focus();
      const newCursor = start + before.length + selected.length + after.length;
      ta.setSelectionRange(newCursor, newCursor);
    });
  }

  function insertBlock(text: string) {
    const ta = textareaRef.current;
    if (!ta) return;
    const pos = ta.selectionStart;
    const prefix = pos > 0 && value[pos - 1] !== '\n' ? '\n\n' : '';
    const newVal = value.slice(0, pos) + prefix + text + '\n\n' + value.slice(pos);
    onChange(newVal);
    requestAnimationFrame(() => { ta.focus(); });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch('/api/blog/upload-image', { method: 'POST', body: fd });
      const data = await res.json() as { url?: string; error?: string };
      if (res.ok && data.url) {
        const altText = file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
        insertBlock(`![${altText}](${data.url})`);
      } else {
        alert(data.error ?? 'Upload failed');
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  const toolbarGroups: Array<Array<{
    icon: React.ReactNode;
    title: string;
    action: () => void;
    active?: boolean;
  }>> = [
    // Text formatting
    [
      { icon: <Heading2 size={14} />, title: 'Heading (H2)', action: () => insertAtCursor('## ', '', 'Heading') },
      { icon: <Bold size={14} />, title: 'Bold', action: () => insertAtCursor('**', '**', 'bold text') },
      { icon: <Italic size={14} />, title: 'Italic', action: () => insertAtCursor('*', '*', 'italic text') },
      { icon: <Quote size={14} />, title: 'Blockquote', action: () => insertAtCursor('> ', '', 'quote') },
      { icon: <List size={14} />, title: 'Bullet list', action: () => insertBlock('- Item one\n- Item two\n- Item three') },
    ],
    // Media
    [
      {
        icon: uploading ? <Loader2 size={14} className="animate-spin" /> : <Image size={14} />,
        title: 'Upload image',
        action: () => !uploading && fileInputRef.current?.click(),
      },
      { icon: <BarChart2 size={14} />, title: 'Insert bar chart', action: () => setShowBarChart(true) },
      { icon: <PieChart size={14} />, title: 'Insert pie chart', action: () => setShowPieChart(true) },
    ],
  ];

  return (
    <div className="flex flex-col gap-0">
      <div className="flex items-center justify-between bg-[#0a0a0a] border border-b-0 border-[#333] px-3 py-2 rounded-t" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
        <span className="text-[#888] text-xs uppercase tracking-widest">
          Content * <span className="normal-case text-[#555] tracking-normal">(Markdown + images + charts)</span>
        </span>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-1 flex-wrap bg-[#0d0d0d] border border-b-0 border-t-0 border-[#333] px-2 py-1.5">
        {toolbarGroups.map((group, gi) => (
          <div key={gi} className="flex items-center gap-0.5">
            {gi > 0 && <div className="w-px h-4 bg-[#333] mx-1" />}
            {group.map((btn, bi) => (
              <button
                key={bi}
                type="button"
                title={btn.title}
                onClick={btn.action}
                className="p-1.5 rounded text-[#888] hover:text-white hover:bg-[#2a2a2a] transition-colors"
              >
                {btn.icon}
              </button>
            ))}
          </div>
        ))}

        {/* Markdown hint */}
        <span className="ml-auto text-[#444] text-[10px] hidden sm:inline">Markdown supported</span>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        rows={rows}
        placeholder={`# Article Heading\n\nWrite your content here. Use the toolbar above to insert images and charts.\n\nExample chart syntax is inserted automatically when you use the toolbar buttons.`}
        className="w-full bg-[#111] border border-[#333] text-white rounded-b px-3 py-2.5 text-sm focus:outline-none focus:border-[#f5c518] transition-colors resize-y font-mono leading-relaxed"
      />

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml"
        className="hidden"
        onChange={handleImageUpload}
      />

      {/* Syntax reference */}
      <div className="mt-2 bg-[#0d0d0d] border border-[#222] rounded px-4 py-3 text-xs text-[#555] leading-relaxed">
        <span className="text-[#444] font-semibold">Chart syntax: </span>
        <code className="text-[#f5c518]">:::barchart</code> or <code className="text-[#f5c518]">:::piechart</code>
        {' '}— use the toolbar buttons to insert. Images: <code className="text-[#f5c518]">![alt text](url)</code>
      </div>

      {/* Modals */}
      {showBarChart && (
        <BarChartModal
          onInsert={insertBlock}
          onClose={() => setShowBarChart(false)}
        />
      )}
      {showPieChart && (
        <PieChartModal
          onInsert={insertBlock}
          onClose={() => setShowPieChart(false)}
        />
      )}
    </div>
  );
}
