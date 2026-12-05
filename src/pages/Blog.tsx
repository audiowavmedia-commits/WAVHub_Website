import { Helmet } from '@dr.pogodin/react-helmet';
import { useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { pages } from 'virtual:content';
import BlogCard from '../components/blog/BlogCard';
import SubscribeForm from '../components/SubscribeForm';
import {
  fetchBlogPosts,
  getBlogPosts,
  getPostsByCategory,
  getPostsByTag,
  paginatePosts,
  getAllCategories,
  getAllTags,
} from '../lib/blog';
import type { BlogPost } from '../lib/blog';

const blog = pages.blog;

const POSTS_PER_PAGE = 9;

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const categoryFilter = searchParams.get('category');
  const tagFilter = searchParams.get('tag');
  const page = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    fetchBlogPosts().then((posts) => {
      setAllPosts(posts);
      setLoading(false);
    });
  }, []);

  const publishedPosts = getBlogPosts(allPosts);

  let filteredPosts: BlogPost[];
  if (categoryFilter) {
    filteredPosts = getPostsByCategory(publishedPosts, categoryFilter);
  } else if (tagFilter) {
    filteredPosts = getPostsByTag(publishedPosts, tagFilter);
  } else {
    filteredPosts = publishedPosts;
  }

  const categories = getAllCategories(publishedPosts);
  const tags = getAllTags(publishedPosts);
  const { posts: paginatedPosts, pagination } = paginatePosts(filteredPosts, page, POSTS_PER_PAGE);

  // Split: featured = first post (only on unfiltered page 1), rest = grid
  const isUnfiltered = !categoryFilter && !tagFilter && page === 1;
  const featuredPost = isUnfiltered && paginatedPosts.length > 0 ? paginatedPosts[0] : null;
  const gridPosts = featuredPost ? paginatedPosts.slice(1) : paginatedPosts;

  const clearFilters = () => setSearchParams({});
  const setCategory = (category: string) => setSearchParams({ category });
  const setTag = (tag: string) => setSearchParams({ tag });
  const goToPage = (newPage: number) => {
    const params: Record<string, string> = { page: newPage.toString() };
    if (categoryFilter) params.category = categoryFilter;
    if (tagFilter) params.tag = tagFilter;
    setSearchParams(params);
  };

  const site = 'https://wavhub.global';
  const pageUrl = `${site}/blog`;

  return (
    <div style={{ background: 'var(--surface-base)', minHeight: '100vh' }}>
      <Helmet>
        <title>WAV Insights — Programmatic Audio Advertising Philippines Blog | WAVHub</title>
        <meta name="description" content="Expert perspectives on programmatic audio advertising in the Philippines — in-location audio, transit media, retail audio networks, and platform updates from the WAVHub team." />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content="WAV Insights — Programmatic Audio Philippines Blog | WAVHub" />
        <meta property="og:description" content="Platform updates, case studies, and audio advertising intelligence from the WAVHub team. Covering programmatic audio advertising across the Philippines — transit, retail, and in-location media." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAV Insights — Programmatic Audio Philippines Blog | WAVHub" />
        <meta name="twitter:description" content="Platform updates, case studies, and audio advertising intelligence from WAVHub — programmatic audio advertising across the Philippines." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <meta name="keywords" content="programmatic audio advertising Philippines, audio advertising blog, in-location audio Philippines, transit audio media, retail audio network Philippines" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${pageUrl}#blog`,
          name: 'WAV Insights',
          description: 'Industry perspectives, platform updates, and programmatic audio intelligence from the WAVHub team.',
          url: pageUrl,
          publisher: { '@id': `${site}/#organization` },
          isPartOf: { '@id': `${site}/#website` },
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      {/* ── Page header ─────────────────────────────────────────────────────── */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 md:py-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
          >
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
              {blog.hero.eyebrow}
            </span>
            <h1
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white mt-3 leading-[1.1]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {blog.hero.headline}
            </h1>
            <p className="text-base md:text-lg mt-4 max-w-xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {blog.hero.subheadline}
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Category / tag filter bar ────────────────────────────────────────── */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'var(--surface-raise)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none" role="group" aria-label="Filter by category">
            <button
              onClick={clearFilters}
              className="flex-shrink-0 px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-sm transition-all duration-200"
              style={{
                background: !categoryFilter && !tagFilter ? '#f5c518' : 'transparent',
                color: !categoryFilter && !tagFilter ? '#111' : 'rgba(255,255,255,0.75)',
                border: !categoryFilter && !tagFilter ? '1px solid #f5c518' : '1px solid #2a2a2a',
              }}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="flex-shrink-0 px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-sm transition-all duration-200"
                style={{
                  background: categoryFilter === cat ? '#f5c518' : 'transparent',
                  color: categoryFilter === cat ? '#111' : 'rgba(255,255,255,0.75)',
                  border: categoryFilter === cat ? '1px solid #f5c518' : '1px solid #2a2a2a',
                }}
              >
                {cat}
              </button>
            ))}
            {tags.slice(0, 6).map((tag) => (
              <button
                key={tag}
                onClick={() => setTag(tag)}
                className="flex-shrink-0 px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-sm transition-all duration-200"
                style={{
                  background: tagFilter === tag ? '#b6f518' : 'transparent',
                  color: tagFilter === tag ? '#111' : 'rgba(255,255,255,0.88)',
                  border: tagFilter === tag ? '1px solid #b6f518' : '1px solid #222',
                }}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 md:py-14">

        {loading ? (
          /* Skeleton */
          <div className="space-y-8">
            <div className="w-full rounded-sm animate-pulse" style={{ height: '560px', background: '#1a1a1a' }} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: '#222' }}>
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse" style={{ height: '320px', background: '#1a1a1a' }} />
              ))}
            </div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg font-semibold text-white mb-2">No posts found</p>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.68)' }}>
              {categoryFilter ? `No posts in "${categoryFilter}"` : tagFilter ? `No posts tagged "${tagFilter}"` : 'This is where you get data driven insights from our Industry.'}
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 text-xs font-bold tracking-widest uppercase rounded-sm"
              style={{ background: '#f5c518', color: '#111' }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* Featured post — full-bleed hero */}
            {featuredPost && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' as const }}
                className="mb-px"
              >
                <BlogCard post={featuredPost} variant="featured" />
              </motion.div>
            )}

            {/* Grid of remaining posts */}
            {gridPosts.length > 0 && (
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5"
              >
                {gridPosts.map((post, i) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' as const }}
                  >
                    <BlogCard post={post} variant="default" />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="mt-14 flex justify-center items-center gap-2">
                <button
                  onClick={() => goToPage(pagination.currentPage - 1)}
                  disabled={!pagination.hasPreviousPage}
                  className="px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', background: 'var(--surface-card)', boxShadow: 'var(--shadow-sm)' }}
                >
                  ← Prev
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      className="w-9 h-9 text-xs font-bold transition-colors"
                      style={{
                        background: pageNum === pagination.currentPage ? '#f5c518' : 'var(--surface-card)',
                        color: pageNum === pagination.currentPage ? '#111' : 'rgba(255,255,255,0.75)',
                        border: pageNum === pagination.currentPage ? '1px solid #f5c518' : '1px solid rgba(255,255,255,0.1)',
                        boxShadow: pageNum === pagination.currentPage ? 'var(--shadow-gold-sm)' : 'var(--shadow-sm)',
                      }}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => goToPage(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', background: 'var(--surface-card)', boxShadow: 'var(--shadow-sm)' }}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}

        {/* ── Subscribe banner ──────────────────────────────────────────────── */}
        <div
          className="mt-20 grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,255,255,0.09)',
            boxShadow: 'var(--shadow-xl), var(--inset-highlight)',
          }}
        >
          {/* Left — copy */}
          <div
            className="p-10 md:p-14"
            style={{
              background: 'var(--surface-card)',
              borderRight: '1px solid rgba(255,255,255,0.07)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
              Newsletter
            </span>
            <h3
              className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black text-white mt-3 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Stay ahead of the audio advertising curve.
            </h3>
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Get WAVHub insights, platform updates, and industry intelligence delivered directly to your inbox. No spam — unsubscribe anytime.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                'Platform updates',
                'Industry trends',
                'Case studies',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#f5c518' }} />
                  <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.78)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right — form */}
          <div className="p-10 md:p-14" style={{ background: 'var(--surface-raise)' }}>
            <SubscribeForm variant="dark" />
          </div>
        </div>

        {/* ── Recent tags cloud ─────────────────────────────────────────────── */}
        {tags.length > 0 && (
          <div className="mt-16 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <span className="text-xs font-bold tracking-widest uppercase block mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Browse by topic
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Browse by tag">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setTag(tag)}
                  className="px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 hover:border-[#f5c518] hover:text-white"
                  style={{
                    background: 'var(--surface-card)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    color: 'rgba(255,255,255,0.68)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
