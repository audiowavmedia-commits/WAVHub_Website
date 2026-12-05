/**
 * POST /api/admin/blog-posts
 * Create a new blog post — writes a JSON file to src/content/data/blog/<slug>.json
 */
import type { Request, Response } from 'express';
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { requireAdmin } from '@/server/auth-middleware';
import { getBlogDir } from '@/server/blog-dir';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default [
  requireAdmin,
  async function handler(req: Request, res: Response) {
    try {
      const {
        title,
        excerpt,
        author,
        category,
        tags,
        content,
        published = true,
        publishedAt,
        seoTitle,
        seoDescription,
        slug: customSlug,
      } = req.body as {
        title?: string;
        excerpt?: string;
        author?: string;
        category?: string;
        tags?: string[];
        content?: string;
        published?: boolean;
        publishedAt?: string;
        seoTitle?: string;
        seoDescription?: string;
        slug?: string;
      };

      if (!title || !excerpt || !author || !category || !content) {
        return res.status(400).json({ error: 'title, excerpt, author, category, and content are required' });
      }

      const slug = customSlug ? slugify(customSlug) : slugify(title);
      if (!slug) {
        return res.status(400).json({ error: 'Could not generate a valid slug from the title' });
      }

      const blogDir = getBlogDir();
      await mkdir(blogDir, { recursive: true });

      const filePath = join(blogDir, `${slug}.json`);

      // Check for duplicate slug
      try {
        const { access } = await import('node:fs/promises');
        await access(filePath);
        return res.status(409).json({ error: `A post with slug "${slug}" already exists` });
      } catch {
        // File doesn't exist — good, proceed
      }

      const post = {
        id: `post-${slug}`,
        slug,
        title: title.trim(),
        excerpt: excerpt.trim(),
        author: author.trim(),
        publishedAt: publishedAt ?? new Date().toISOString().split('T')[0],
        category: category.trim(),
        tags: tags ?? [],
        published,
        status: published ? 'published' : 'draft',
        seoTitle: seoTitle ?? title.trim(),
        seoDescription: seoDescription ?? excerpt.trim(),
        content: content.trim(),
      };

      await writeFile(filePath, JSON.stringify(post, null, 2), 'utf-8');

      res.status(201).json({ success: true, post });
    } catch (err) {
      console.error('admin.blog-posts.create.error', err);
      res.status(500).json({ error: 'Failed to create blog post' });
    }
  },
];
