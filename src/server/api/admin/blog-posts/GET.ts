/**
 * Returns the full list of blog posts for the admin dashboard.
 * Includes content and tags so the compose panel can send complete newsletters.
 */
import type { Request, Response } from 'express';
import { requireAdmin } from '@/server/auth-middleware';
import { loadAllBlogPosts } from '@/server/api/blog-posts/GET.js';

export default [
  requireAdmin,
  async function handler(_req: Request, res: Response) {
    try {
      // loadAllBlogPosts already reads every field including content and tags
      const posts = await loadAllBlogPosts();
      res.json({ posts });
    } catch (err) {
      console.error('admin.blog-posts.error', err);
      res.status(500).json({ error: 'Failed to load blog posts' });
    }
  },
];
