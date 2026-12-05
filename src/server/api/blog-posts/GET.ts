/**
 * GET /api/blog-posts
 * Public endpoint — returns all published blog posts read from the filesystem at runtime.
 * This bypasses virtual:content (build-time) so newly created posts appear immediately.
 */
import type { Request, Response } from 'express';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getBlogDir } from '@/server/blog-dir';

export interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  tags: string[];
  published: boolean;
  status?: string;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
}

function getBlogDirPath(): string {
  return getBlogDir();
}

export async function loadAllBlogPosts(): Promise<BlogPostData[]> {
  const dir = getBlogDirPath();
  let files: string[];
  try {
    files = await readdir(dir);
  } catch {
    return [];
  }

  const posts: BlogPostData[] = [];
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    try {
      const raw = await readFile(join(dir, file), 'utf-8');
      const data = JSON.parse(raw) as Partial<BlogPostData>;
      posts.push({
        id: data.id ?? `post-${file.replace('.json', '')}`,
        slug: data.slug ?? file.replace('.json', ''),
        title: data.title ?? '',
        excerpt: data.excerpt ?? '',
        content: data.content ?? '',
        author: data.author ?? '',
        publishedAt: data.publishedAt ?? '',
        updatedAt: data.updatedAt,
        category: data.category ?? '',
        tags: data.tags ?? [],
        published: data.published ?? true,
        status: data.status,
        featuredImage: data.featuredImage,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
      });
    } catch {
      // skip malformed files
    }
  }

  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export default async function handler(req: Request, res: Response) {
  try {
    const now = new Date();
    const all = await loadAllBlogPosts();
    const published = all.filter((p) => {
      if (!p.published) return false;
      // Treat date-only strings as local midnight to avoid UTC-offset false-future
      const dateStr = p.publishedAt;
      const d = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
        ? new Date(`${dateStr}T00:00:00`)
        : new Date(dateStr);
      return d <= now;
    });
    res.json({ posts: published });
  } catch (err) {
    console.error('blog-posts.list.error', err);
    res.status(500).json({ error: 'Failed to load blog posts' });
  }
}
