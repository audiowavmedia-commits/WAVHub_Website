/**
 * ChartBlocks — renders :::barchart and :::piechart fenced blocks
 * embedded in blog post markdown content.
 *
 * Syntax (produced by RichBlogEditor toolbar):
 *
 *   :::barchart
 *   title: Monthly Listeners
 *   unit: K
 *   Category A | 42 | #f5c518
 *   Category B | 28 | #b6f518
 *   :::
 *
 *   :::piechart
 *   title: Audience Split
 *   Commuters | 45 | #f5c518
 *   Shoppers   | 30 | #b6f518
 *   :::
 */
import { motion } from 'motion/react';

// ── Shared types ──────────────────────────────────────────────────────────────

// ── Parser ────────────────────────────────────────────────────────────────────

function parseChartBlock(raw: string): { title: string; unit: string; rows: Array<{ label: string; value: number; color: string }> } {
  const lines = raw.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  let title = '';
  let unit = '';
  const rows: Array<{ label: string; value: number; color: string }> = [];

  for (const line of lines) {
    if (line.startsWith('title:')) { title = line.slice(6).trim(); continue; }
    if (line.startsWith('unit:'))  { unit  = line.slice(5).trim(); continue; }
    const parts = line.split('|').map((p) => p.trim());
    if (parts.length >= 2) {
      const label = parts[0];
      const value = parseFloat(parts[1]) || 0;
      const color = parts[2] ?? '#f5c518';
      if (label && value > 0) rows.push({ label, value, color });
    }
  }
  return { title, unit, rows };
}

// ── Bar Chart ─────────────────────────────────────────────────────────────────

export function BarChartBlock({ raw }: { raw: string }) {
  const { title, unit, rows } = parseChartBlock(raw);
  if (!rows.length) return null;

  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <div className="my-8 rounded-lg overflow-hidden" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
      {title && (
        <div className="px-6 pt-5 pb-2">
          <h4 className="text-white font-bold text-base">{title}</h4>
          {unit && <p className="text-[#666] text-xs mt-0.5">Unit: {unit}</p>}
        </div>
      )}
      <div className="px-6 pb-6 pt-4 flex flex-col gap-3">
        {rows.map((row, i) => {
          const pct = (row.value / max) * 100;
          return (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[#aaa] text-sm w-32 flex-shrink-0 text-right truncate">{row.label}</span>
              <div className="flex-1 bg-[#111] rounded-sm h-8 overflow-hidden relative">
                <motion.div
                  className="h-full rounded-sm flex items-center px-3"
                  style={{ background: row.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(pct, 3)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' as const }}
                >
                  <span className="text-xs font-bold text-black whitespace-nowrap">
                    {row.value.toLocaleString()}{unit ? ` ${unit}` : ''}
                  </span>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Pie Chart ─────────────────────────────────────────────────────────────────

export function PieChartBlock({ raw }: { raw: string }) {
  const { title, rows } = parseChartBlock(raw);
  if (!rows.length) return null;

  const total = rows.reduce((a, r) => a + r.value, 0);
  if (total === 0) return null;

  // Build SVG arcs
  const R = 80;
  const CX = 100;
  const CY = 100;

  function toRad(deg: number) { return (deg - 90) * (Math.PI / 180); }
  function arcPath(startDeg: number, endDeg: number) {
    const x1 = CX + R * Math.cos(toRad(startDeg));
    const y1 = CY + R * Math.sin(toRad(startDeg));
    const x2 = CX + R * Math.cos(toRad(endDeg));
    const y2 = CY + R * Math.sin(toRad(endDeg));
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${CX} ${CY} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  }

  let cumDeg = 0;
  const slices = rows.map((r) => {
    const deg = (r.value / total) * 360;
    const path = arcPath(cumDeg, cumDeg + deg - 0.3); // tiny gap
    const midDeg = cumDeg + deg / 2;
    const lx = CX + (R * 0.65) * Math.cos(toRad(midDeg));
    const ly = CY + (R * 0.65) * Math.sin(toRad(midDeg));
    cumDeg += deg;
    return { ...r, path, pct: (r.value / total) * 100, lx, ly };
  });

  return (
    <div className="my-8 rounded-lg overflow-hidden" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
      {title && (
        <div className="px-6 pt-5 pb-2">
          <h4 className="text-white font-bold text-base">{title}</h4>
        </div>
      )}
      <div className="px-6 pb-6 pt-4 flex flex-col sm:flex-row items-center gap-8">
        {/* SVG pie */}
        <div className="flex-shrink-0">
          <svg width="200" height="200" viewBox="0 0 200 200">
            {slices.map((s, i) => (
              <path key={i} d={s.path} fill={s.color} stroke="#1a1a1a" strokeWidth="2" />
            ))}
            {/* Percentage labels for slices > 8% */}
            {slices.filter((s) => s.pct >= 8).map((s, i) => (
              <text
                key={i}
                x={s.lx}
                y={s.ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10"
                fontWeight="700"
                fill="#111"
              >
                {s.pct.toFixed(0)}%
              </text>
            ))}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2.5 flex-1">
          {slices.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-sm flex-shrink-0" style={{ background: s.color }} />
              <span className="text-[#ccc] text-sm flex-1">{s.label}</span>
              <span className="text-white font-bold text-sm">{s.pct.toFixed(1)}%</span>
              <span className="text-[#555] text-xs w-16 text-right">{s.value.toLocaleString()}</span>
            </div>
          ))}
          <div className="mt-1 pt-2 border-t border-[#2a2a2a] flex justify-between text-xs text-[#555]">
            <span>Total</span>
            <span className="text-[#aaa] font-semibold">{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Pre-processor: split markdown into text + chart blocks ────────────────────

export type ContentSegment =
  | { type: 'markdown'; content: string }
  | { type: 'barchart'; raw: string }
  | { type: 'piechart'; raw: string };

export function splitContentSegments(content: string): ContentSegment[] {
  const segments: ContentSegment[] = [];
  const regex = /:::(barchart|piechart)\n([\s\S]*?):::/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'markdown', content: content.slice(lastIndex, match.index) });
    }
    segments.push({ type: match[1] as 'barchart' | 'piechart', raw: match[2] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    segments.push({ type: 'markdown', content: content.slice(lastIndex) });
  }

  return segments;
}
