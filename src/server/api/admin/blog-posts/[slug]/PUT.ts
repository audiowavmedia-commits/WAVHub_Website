/**
 * PUT /api/admin/blog-posts/:slug
 * Update an existing blog post JSON file
 */
import type { Request, Response } from 'express';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { requireAdmin } from '@/server/auth-middleware';
import { getBlogDir } from '@/server/blog-dir';

function getBlogDirPath(): string {
  return getBlogDir();
}

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const { slug } = req.params as { slug: string };
      const blogDir = getBlogDirPath();
      const filePath = join(blogDir, `${slug}.json`);

      let existing: Record<string, unknown>;
      try {
        const raw = await readFile(filePath, 'utf-8');
        existing = JSON.parse(raw) as Record<string, unknown>;
      } catch {
        return res.status(404).json({ error: `Post "${slug}" not found` });
      }

      const updates = req.body as Partial<{
        title: string;
        excerpt: string;
        author: string;
        category: string;
        tags: string[];
        content: string;
        published: boolean;
        publishedAt: string;
        seoTitle: string;
        seoDescription: string;
      }>;

      const updated = {
        ...existing,
        ...Object.fromEntries(
          Object.entries(updates).filter(([, v]) => v !== undefined),
        ),
        status: (updates.published ?? existing.published) ? 'published' : 'draft',
      };

      await writeFile(filePath, JSON.stringify(updated, null, 2), 'utf-8');

      res.json({ success: true, post: updated });
    } catch (err) {
      console.error('admin.blog-posts.update.error', err);
      res.status(500).json({ error: 'Failed to update blog post' });
    }
  },
];
