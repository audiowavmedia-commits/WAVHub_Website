/**
 * GET /api/blog-posts/:slug
 * Public endpoint — returns a single published blog post by slug.
 */
import type { Request, Response } from 'express';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getBlogDir } from '@/server/blog-dir';

export default async function handler(req: Request, res: Response) {
  try {
    const { slug } = req.params as { slug: string };
    const filePath = join(getBlogDir(), `${slug}.json`);

    let data: ReturnType<typeof JSON.parse>;
    try {
      const raw = await readFile(filePath, 'utf-8');
      data = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return res.status(404).json({ error: 'Post not found' });
    }

    const now = new Date();
    if (!data.published || new Date(data.publishedAt as string) > now) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ post: data });
  } catch (err) {
    console.error('blog-posts.get.error', err);
    res.status(500).json({ error: 'Failed to load blog post' });
  }
}
