/**
 * DELETE /api/admin/blog-posts/:slug
 * Remove a blog post JSON file
 */
import type { Request, Response } from 'express';
import { unlink } from 'node:fs/promises';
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
      const slug = typeof req.params.slug === 'string' ? req.params.slug : req.params.slug[0];
      const filePath = join(getBlogDirPath(), `${slug}.json`);

      try {
        await unlink(filePath);
      } catch {
        return res.status(404).json({ error: `Post "${slug}" not found` });
      }

      res.json({ success: true, message: `Post "${slug}" deleted` });
    } catch (err) {
      console.error('admin.blog-posts.delete.error', err);
      res.status(500).json({ error: 'Failed to delete blog post' });
    }
  },
];
