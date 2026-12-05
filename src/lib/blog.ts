/**
 * Blog Post Interface
 *
 * Defines the structure for blog posts in the application.
 */
export interface BlogPost {
  /** Stable id (format: post-<nanoid>) carried in each post file's frontmatter */
  id: string;
  /** URL-friendly identifier */
  slug: string;
  /** Post title */
  title: string;
  /** Short description (160 chars max recommended) */
  excerpt: string;
  /** Full post content (markdown or HTML) */
  content: string;
  /** Author name */
  author?: string;
  /** Publication date (ISO 8601 format) */
  publishedAt: string;
  /** Last updated date (ISO 8601 format) */
  updatedAt?: string;
  /** Post tags for filtering */
  tags?: string[];
  /** Post category */
  category?: string;
  /** Featured image URL or path */
  featuredImage?: string;
  /** SEO-optimized title (60 chars max recommended) */
  seoTitle?: string;
  /** SEO meta description (160 chars max recommended) */
  seoDescription?: string;
  /** Whether post is published or draft */
  published: boolean;
  /** Lifecycle status carried in the post file's frontmatter (published | scheduled | draft) */
  status?: 'published' | 'scheduled' | 'draft';
}

// ─── Runtime API fetch ────────────────────────────────────────────────────────
// Blog posts are read from the filesystem via /api/blog-posts at runtime so that
// posts created through the admin CMS appear immediately without a rebuild.

let _cachedPosts: BlogPost[] | null = null;
let _cacheTime = 0;
const CACHE_TTL_MS = 30_000; // 30 s — short enough to feel instant after publish

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  // Always bypass cache on first load to avoid stale UTC-date filtered results
  const now = Date.now();
  if (_cachedPosts && now - _cacheTime < CACHE_TTL_MS) return _cachedPosts;

  try {
    const res = await fetch('/api/blog-posts');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { posts: BlogPost[] };
    _cachedPosts = data.posts;
    _cacheTime = now;
    return _cachedPosts;
  } catch (err) {
    console.error('blog.fetchBlogPosts.error', err);
    return _cachedPosts ?? [];
  }
}

export function invalidateBlogCache() {
  _cachedPosts = null;
  _cacheTime = 0;
}

// ─── Synchronous helpers (work on a pre-fetched list) ─────────────────────────

// ─── Date helpers ─────────────────────────────────────────────────────────────
// ISO date-only strings (e.g. "2026-07-28") are parsed by `new Date()` as UTC
// midnight, which is 8 AM in Manila (UTC+8). This makes posts appear "future"
// for the first 8 hours of their publish day. We normalise by treating any
// date-only string as local midnight so the comparison is timezone-safe.
function parsePublishDate(dateStr: string): Date {
  if (!dateStr) return new Date(0);
  // If it's a date-only string (YYYY-MM-DD), append T00:00:00 to force local time
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return new Date(`${dateStr}T00:00:00`);
  }
  return new Date(dateStr);
}

export function getBlogPosts(posts: BlogPost[] = []): BlogPost[] {
  const now = new Date();
  return posts
    .filter((post) => post.published && parsePublishDate(post.publishedAt) <= now)
    .sort((a, b) => parsePublishDate(b.publishedAt).getTime() - parsePublishDate(a.publishedAt).getTime());
}

export function getPostBySlug(posts: BlogPost[], slug: string): BlogPost | null {
  const now = new Date();
  return (
    posts.find(
      (post) => post.slug === slug && post.published && parsePublishDate(post.publishedAt) <= now,
    ) ?? null
  );
}

export function getPostById(posts: BlogPost[], id: string): BlogPost | null {
  return posts.find((post) => post.id === id) ?? null;
}

export function getPostsByTag(posts: BlogPost[], tag: string): BlogPost[] {
  const now = new Date();
  return posts
    .filter(
      (post) => post.published && post.tags?.includes(tag) && parsePublishDate(post.publishedAt) <= now,
    )
    .sort((a, b) => parsePublishDate(b.publishedAt).getTime() - parsePublishDate(a.publishedAt).getTime());
}

export function getPostsByCategory(posts: BlogPost[], category: string): BlogPost[] {
  const now = new Date();
  return posts
    .filter(
      (post) =>
        post.published && post.category === category && parsePublishDate(post.publishedAt) <= now,
    )
    .sort((a, b) => parsePublishDate(b.publishedAt).getTime() - parsePublishDate(a.publishedAt).getTime());
}

export function getRelatedPosts(posts: BlogPost[], post: BlogPost, limit = 3): BlogPost[] {
  const all = getBlogPosts(posts);
  const scored = all
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let score = 0;
      if (p.category === post.category) score += 3;
      if (p.tags && post.tags) {
        score += p.tags.filter((t) => post.tags?.includes(t)).length;
      }
      return { post: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime();
    });
  return scored.slice(0, limit).map((item) => item.post);
}

export function getAllTags(posts: BlogPost[]): string[] {
  const now = new Date();
  const tags = new Set<string>();
  posts
    .filter((post) => post.published && new Date(post.publishedAt) <= now)
    .forEach((post) => post.tags?.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getAllCategories(posts: BlogPost[]): string[] {
  const now = new Date();
  const cats = new Set<string>();
  posts
    .filter((post) => post.published && new Date(post.publishedAt) <= now)
    .forEach((post) => { if (post.category) cats.add(post.category); });
  return Array.from(cats).sort();
}

export function paginatePosts(posts: BlogPost[], page = 1, pageSize = 9) {
  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / pageSize);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * pageSize;
  return {
    posts: posts.slice(startIndex, startIndex + pageSize),
    pagination: {
      currentPage,
      totalPages,
      totalPosts,
      pageSize,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export function calculateReadingTime(content: string): number {
  const plainText = content.replace(/<[^>]*>/g, '').replace(/[#*_`]/g, '');
  const wordCount = plainText.split(/\s+/).filter((w) => w.length > 0).length;
  return Math.ceil(wordCount / 200);
}

export function formatPostDate(
  dateString: string,
  format: 'short' | 'long' | 'full' = 'long',
): string {
  const date = new Date(dateString);
  const optionsMap: Record<'short' | 'long' | 'full', Intl.DateTimeFormatOptions> = {
    short: { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' },
    long: { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' },
    full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' },
  };
  return date.toLocaleDateString('en-US', optionsMap[format]);
}
