/**
 * POST /api/blog/upload-image
 * Accepts multipart/form-data with a single "image" field.
 * Saves to /shared-storage/public/assets/blog-images/ and returns the public URL.
 * Admin-only.
 */
import type { Request, Response } from 'express';
import { BLOG_IMAGES_DIR, BLOG_IMAGES_PUBLIC_PREFIX } from '@/server/data-dir';
import { requireAdmin } from '@/server/auth-middleware';
import fs from 'fs/promises';
import path from 'path';
import { randomBytes } from 'crypto';

const UPLOAD_DIR = BLOG_IMAGES_DIR;
const PUBLIC_PREFIX = BLOG_IMAGES_PUBLIC_PREFIX;

const ALLOWED_MIME: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
};

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      // multer is not installed — parse raw body manually via busboy-style approach.
      // We use the built-in multipart parsing via express's raw body + boundary parsing.
      // Simpler: use express-fileupload or just read the raw multipart body.
      // Since we have no extra deps, we parse the multipart manually using Node streams.

      const contentType = req.headers['content-type'] ?? '';
      if (!contentType.includes('multipart/form-data')) {
        return res.status(400).json({ error: 'Expected multipart/form-data' });
      }

      const boundary = contentType.split('boundary=')[1]?.trim();
      if (!boundary) return res.status(400).json({ error: 'Missing boundary' });

      // Collect raw body
      const chunks: Buffer[] = [];
      await new Promise<void>((resolve, reject) => {
        req.on('data', (chunk: Buffer) => chunks.push(chunk));
        req.on('end', resolve);
        req.on('error', reject);
      });
      const raw = Buffer.concat(chunks);

      // Parse multipart — find the "image" part
      const boundaryBuf = Buffer.from(`--${boundary}`);
      const parts = splitBuffer(raw, boundaryBuf);

      let fileBuffer: Buffer | null = null;
      let mimeType = 'image/jpeg';
      let originalName = 'upload';

      for (const part of parts) {
        const headerEnd = indexOfSequence(part, Buffer.from('\r\n\r\n'));
        if (headerEnd === -1) continue;
        const headerStr = part.slice(0, headerEnd).toString('utf8');
        if (!headerStr.includes('name="image"')) continue;

        // Extract content-type
        const ctMatch = headerStr.match(/Content-Type:\s*([^\r\n]+)/i);
        if (ctMatch) mimeType = ctMatch[1].trim();

        // Extract filename
        const fnMatch = headerStr.match(/filename="([^"]+)"/i);
        if (fnMatch) originalName = fnMatch[1];

        // Body is after \r\n\r\n, strip trailing \r\n
        let body = part.slice(headerEnd + 4);
        if (body.slice(-2).toString() === '\r\n') body = body.slice(0, -2);
        fileBuffer = body;
        break;
      }

      if (!fileBuffer || fileBuffer.length === 0) {
        return res.status(400).json({ error: 'No image file found in request' });
      }

      const ext = ALLOWED_MIME[mimeType] ?? path.extname(originalName) ?? '.jpg';
      if (!Object.values(ALLOWED_MIME).includes(ext)) {
        return res.status(400).json({ error: 'Unsupported image type' });
      }

      // Ensure upload dir exists
      await fs.mkdir(UPLOAD_DIR, { recursive: true });

      const filename = `${Date.now()}-${randomBytes(6).toString('hex')}${ext}`;
      const filePath = path.join(UPLOAD_DIR, filename);
      await fs.writeFile(filePath, fileBuffer);

      const url = `${PUBLIC_PREFIX}/${filename}`;
      res.json({ url, filename });
    } catch (err) {
      console.error('blog.upload-image.error', err);
      res.status(500).json({ error: 'Upload failed' });
    }
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function splitBuffer(buf: Buffer, delimiter: Buffer): Buffer[] {
  const parts: Buffer[] = [];
  let start = 0;
  while (start < buf.length) {
    const idx = indexOfSequence(buf, delimiter, start);
    if (idx === -1) { parts.push(buf.slice(start)); break; }
    parts.push(buf.slice(start, idx));
    start = idx + delimiter.length;
    // skip \r\n after boundary
    if (buf[start] === 0x0d && buf[start + 1] === 0x0a) start += 2;
    // stop at closing boundary (--)
    if (buf[start] === 0x2d && buf[start + 1] === 0x2d) break;
  }
  return parts.filter((p) => p.length > 0);
}

function indexOfSequence(buf: Buffer, seq: Buffer, offset = 0): number {
  for (let i = offset; i <= buf.length - seq.length; i++) {
    let match = true;
    for (let j = 0; j < seq.length; j++) {
      if (buf[i + j] !== seq[j]) { match = false; break; }
    }
    if (match) return i;
  }
  return -1;
}
