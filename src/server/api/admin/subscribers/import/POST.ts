/**
 * POST /api/admin/subscribers/import
 * Bulk-import subscribers from a CSV upload or JSON array.
 * Accepts multipart/form-data with a `file` field (CSV),
 * OR application/json with a `subscribers` array.
 *
 * CSV format: name,email  (header row required)
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/server/auth-middleware';

interface SubscriberRow {
  name: string;
  email: string;
}

/** Split a single CSV line respecting double-quoted fields. */
function splitCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      // Escaped quote inside a quoted field
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCSV(text: string): SubscriberRow[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 1) return [];

  const header = splitCSVLine(lines[0].toLowerCase()).map((h) => h.replace(/"/g, '').trim());
  const emailIdx = header.indexOf('email');

  // email column is required; name is optional
  if (emailIdx === -1) return [];

  const nameIdx = header.indexOf('name');

  const rows: SubscriberRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitCSVLine(lines[i]);
    const email = (cols[emailIdx] ?? '').replace(/"/g, '').trim().toLowerCase();
    const name = nameIdx >= 0 ? (cols[nameIdx] ?? '').replace(/"/g, '').trim() : '';
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      rows.push({ name: name || email.split('@')[0], email });
    }
  }
  return rows;
}

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      let rows: SubscriberRow[] = [];

      const contentType = req.headers['content-type'] ?? '';

      if (contentType.includes('application/json')) {
        // JSON body: { subscribers: [{name, email}, ...] }
        const body = req.body as { subscribers?: SubscriberRow[] };
        rows = (body.subscribers ?? []).filter(
          (r) => r.name && r.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email),
        );
      } else if (
        contentType.includes('text/plain') ||
        contentType.includes('text/csv') ||
        contentType.includes('application/csv') ||
        contentType.includes('application/octet-stream')
      ) {
        // Raw CSV body (parsed by express.text middleware)
        const text = typeof req.body === 'string' ? req.body : '';
        rows = parseCSV(text);
      } else {
        return res.status(400).json({
          error: 'Send a CSV file (text/csv) or JSON body { subscribers: [{name, email}] }',
        });
      }

      if (rows.length === 0) {
        return res.status(400).json({
          error: 'No valid rows found. Ensure the CSV has an "email" column header and at least one valid email address.',
        });
      }

      let added = 0;
      let skipped = 0;

      for (const row of rows) {
        const existing = await db
          .select()
          .from(subscribers)
          .where(eq(subscribers.email, row.email))
          .limit(1);

        if (existing.length > 0) {
          // Re-activate if inactive
          if (!existing[0].active) {
            await db
              .update(subscribers)
              .set({ active: true, name: row.name })
              .where(eq(subscribers.email, row.email));
            added++;
          } else {
            skipped++;
          }
        } else {
          await db.insert(subscribers).values({
            name: row.name,
            email: row.email,
            source: 'import',
            active: true,
          });
          added++;
        }
      }

      res.json({ success: true, added, skipped, total: rows.length });
    } catch (err) {
      console.error('admin.subscribers.import.error', err);
      res.status(500).json({ error: 'Import failed' });
    }
  },
];
