import SeoHead from '@/components/SeoHead';
import { ORG_ID, SITE_URL } from '@/lib/site-facts';
import NotFoundPage from './_404';
import { useParams, Link, useLoaderData } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import BlogCard from '../components/blog/BlogCard';
import SubscribeForm from '../components/SubscribeForm';
import { fetchBlogPosts, getRelatedPosts, formatPostDate, calculateReadingTime } from '../lib/blog';
import type { BlogPost } from '../lib/blog';
import { BarChartBlock, PieChartBlock, splitContentSegments } from '../components/blog/ChartBlocks';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  // Loader provides the post from SSR; fall back to client-side fetch if loader
  // data is unavailable (e.g. direct client navigation without a loader result).
  const loaderData = useLoaderData() as { post: BlogPost | null } | undefined;
  const [post, setPost] = useState<BlogPost | null | undefined>(
    loaderData !== undefined ? loaderData.post : undefined,
  );
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // If the loader already gave us the post (SSR path), skip the client fetch.
    if (loaderData !== undefined) {
      if (loaderData.post) {
        fetchBlogPosts().then((posts) => {
          setRelatedPosts(getRelatedPosts(posts, loaderData.post!, 3));
        });
      }
      return;
    }
    // Client-side navigation fallback
    if (!slug) { setPost(null); return; }
    fetchBlogPosts().then((posts) => {
      const found = posts.find((p) => p.slug === slug && p.published) ?? null;
      setPost(found);
      if (found) setRelatedPosts(getRelatedPosts(posts, found, 3));
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      setScrollProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  const site = 'https://wavhub.global';

  if (post === undefined) {
    // Derive a slug-based URL for the loading state so crawlers get a real canonical
    const loadingTitle = 'WAVHub Insights — Programmatic Audio Advertising Philippines';
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ background: 'var(--surface-base)' }}>

        <h1 className="sr-only">{loadingTitle}</h1>        <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#f5c518', borderTopColor: 'transparent' }} />
      </main>
    );
  }

  if (!post) return <NotFoundPage />;

  const pageUrl = `${site}/blog/${post.slug}`;
  const readingTime = calculateReadingTime(post.content);
  const formattedDate = formatPostDate(post.publishedAt, 'full');
  const ogImage = post.featuredImage
    ? post.featuredImage.startsWith('http') ? post.featuredImage : `${site}${post.featuredImage}`
    : `${site}/og-image.png`;
  const seoTitle: string = (post as any).seoTitle || `${post.title} | WAVHub`;
  // Fall back to the excerpt, then the opening of the article, so no post ships without a description.
  const plainStart = post.content.replace(/[#*_>`\[\]()!-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155);
  // Search engines show about 160 characters: strip Markdown and trim at a word.
  const clamp = (text: string): string => {
    const plain = text.replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim();
    if (plain.length <= 160) return plain;
    return `${plain.slice(0, 157).replace(/\s+\S*$/, '')}…`;
  };
  const seoDescription: string = clamp((post as any).seoDescription || post.excerpt || plainStart);

  return (
    <main style={{ background: 'var(--surface-base)', minHeight: '100vh' }}>
      <SeoHead
        path={`/blog/${post.slug}`}
        page={{
          name: post.title,
          title: seoTitle,
          description: seoDescription,
          indexable: true,
          ogType: 'article',
          datePublished: post.publishedAt,
          dateModified: (post as any).updatedAt ?? post.publishedAt,
        }}
        parents={[{ name: 'Blog', path: '/blog' }]}
        image={ogImage}
        extraNodes={[
          {
            '@type': 'BlogPosting',
            '@id': `${pageUrl}#article`,
            headline: post.title,
            description: seoDescription,
            url: pageUrl,
            datePublished: post.publishedAt,
            dateModified: (post as any).updatedAt ?? post.publishedAt,
            author: post.author ? { '@type': 'Person', name: post.author } : { '@id': ORG_ID },
            image: ogImage,
            publisher: { '@id': ORG_ID },
            mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
            isPartOf: { '@id': `${SITE_URL}/blog#blog` },
            ...(post.category ? { articleSection: post.category } : {}),
            ...(Array.isArray(post.tags) && post.tags.length > 0 ? { keywords: post.tags.join(', ') } : {}),
          },
        ]}
      />

      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5" style={{ background: 'var(--surface-card)' }}>
        <div
          className="h-full transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%`, background: '#f5c518' }}
        />
      </div>

      {/* ── Back nav ──────────────────────────────────────────────────────────── */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <Link
            to="/blog"
            className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors hover:text-[#f5c518]"
            style={{ color: 'rgba(255,255,255,0.68)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            WAVHub Insights
          </Link>
          {post.category && (
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
              {post.category}
            </span>
          )}
        </div>
      </div>

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden"
        style={{ minHeight: '480px' }}
      >
        {post.featuredImage ? (
          <>
            <div className="absolute inset-0">
              <img
                src={post.featuredImage}
                alt=""
                className="w-full h-full object-cover"
                loading="eager"
                width={1440}
                height={480}
              />
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(to bottom, rgba(34,34,34,0.55) 0%, rgba(34,34,34,0.18) 25%, rgba(34,34,34,0.65) 65%, rgba(34,34,34,0.95) 100%)' }}
            />
          </>
        ) : (
          <div className="absolute inset-0" style={{ background: 'var(--surface-raise)' }} />
        )}

        <div
          className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 flex flex-col justify-end"
          style={{ minHeight: '480px', paddingBottom: '64px', paddingTop: '120px' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' as const }}
          >
            {post.category && (
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-5 px-3 py-1.5"
                style={{ background: '#f5c518', color: '#111' }}
              >
                {post.category}
              </span>
            )}
            <h1
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-lg mt-5 leading-relaxed max-w-2xl" style={{ color: 'rgba(255,255,255,0.85)' }}>
                {post.excerpt}
              </p>
            )}
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mt-7 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.68)' }}>
              {post.author && (
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: '#f5c518', color: '#111' }}
                  >
                    {post.author.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.90)' }}>{post.author}</span>
                </div>
              )}
              {post.author && <span>·</span>}
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              <span>·</span>
              <span>{readingTime} min read</span>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* ── Body: article + sidebar ───────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-14">

          {/* Article */}
          <article ref={articleRef} className="min-w-0">
            <div className="blog-post-body">
              <style dangerouslySetInnerHTML={{ __html: `
                .blog-post-body > *:first-child::first-letter {
                  float: left;
                  font-size: 4.5rem;
                  line-height: 0.82;
                  font-weight: 900;
                  margin-right: 0.5rem;
                  margin-top: 0.1rem;
                  color: #f5c518;
                  font-family: var(--font-heading);
                }
                .blog-post-body p {
                  font-size: 1.0625rem;
                  line-height: 1.85;
                  color: rgba(255,255,255,0.72);
                  margin-bottom: 1.75rem;
                }
                .blog-post-body h2 {
                  font-size: 1.75rem;
                  font-weight: 900;
                  color: #fff;
                  margin-top: 3rem;
                  margin-bottom: 1rem;
                  font-family: var(--font-heading);
                  padding-bottom: 0.75rem;
                  border-bottom: 1px solid rgba(255,255,255,0.08);
                }
                .blog-post-body h3 {
                  font-size: 1.25rem;
                  font-weight: 800;
                  color: #fff;
                  margin-top: 2.5rem;
                  margin-bottom: 0.75rem;
                  font-family: var(--font-heading);
                }
                .blog-post-body h4 {
                  font-size: 1.05rem;
                  font-weight: 700;
                  color: rgba(255,255,255,0.9);
                  margin-top: 2rem;
                  margin-bottom: 0.5rem;
                }
                .blog-post-body blockquote {
                  margin: 2.5rem 0;
                  padding: 1.5rem 2rem;
                  border-left: 3px solid #f5c518;
                  background: #1e1e1e;
                  box-shadow: 0 4px 20px 0 rgba(0,0,0,0.6), inset 0 1px 0 rgba(245,197,24,0.1);
                  border-radius: 0 8px 8px 0;
                  font-size: 1.15rem;
                  font-style: italic;
                  color: rgba(255,255,255,0.8);
                  line-height: 1.7;
                }
                .blog-post-body ul, .blog-post-body ol {
                  margin: 1.5rem 0;
                  padding-left: 1.5rem;
                  color: rgba(255,255,255,0.88);
                  line-height: 1.8;
                }
                .blog-post-body li {
                  margin-bottom: 0.5rem;
                }
                .blog-post-body ul li::marker {
                  color: #f5c518;
                }
                .blog-post-body ol li::marker {
                  color: #f5c518;
                  font-weight: 700;
                }
                .blog-post-body a {
                  color: #f5c518;
                  text-decoration: underline;
                  text-underline-offset: 3px;
                }
                .blog-post-body a:hover {
                  color: #e6b800;
                }
                .blog-post-body code {
                  font-family: monospace;
                  font-size: 0.875rem;
                  background: #1e1e1e;
                  color: #b6f518;
                  padding: 0.15rem 0.45rem;
                  border-radius: 4px;
                  border: 1px solid rgba(255,255,255,0.08);
                }
                .blog-post-body pre {
                  background: #1e1e1e;
                  border: 1px solid rgba(255,255,255,0.09);
                  box-shadow: 0 8px 32px 0 rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.04);
                  padding: 1.5rem;
                  overflow-x: auto;
                  margin: 2rem 0;
                  border-radius: 8px;
                }
                .blog-post-body pre code {
                  background: none;
                  padding: 0;
                  color: rgba(255,255,255,0.8);
                }
                .blog-post-body img {
                  width: 100%;
                  height: auto;
                  margin: 2.5rem 0;
                  border-radius: 8px;
                  border: 1px solid rgba(255,255,255,0.08);
                  box-shadow: 0 12px 40px 0 rgba(0,0,0,0.7);
                  display: block;
                }
                .blog-post-body hr {
                  border: none;
                  border-top: 1px solid #2a2a2a;
                  margin: 3rem 0;
                }
                .blog-post-body table {
                  width: 100%;
                  border-collapse: collapse;
                  margin: 2rem 0;
                  font-size: 0.9rem;
                }
                .blog-post-body th {
                  background: #1a1a1a;
                  color: #f5c518;
                  font-weight: 700;
                  text-align: left;
                  padding: 0.75rem 1rem;
                  border-bottom: 1px solid #333;
                }
                .blog-post-body td {
                  padding: 0.75rem 1rem;
                  color: rgba(255,255,255,0.85);
                  border-bottom: 1px solid #1e1e1e;
                }
                .blog-post-body tr:hover td {
                  background: #1a1a1a;
                }
              `}} />
              {splitContentSegments(post.content).map((seg, i) => {
                if (seg.type === 'barchart') return <BarChartBlock key={i} raw={seg.raw} />;
                if (seg.type === 'piechart') return <PieChartBlock key={i} raw={seg.raw} />;
                // Strip bare asterisks that aren't part of markdown bold/italic syntax
                const cleaned = seg.content.replace(/(?<!\*)\*(?!\*)/g, '').replace(/\*\*\*/g, '');
                return (
                  <ReactMarkdown
                    key={i}
                    remarkPlugins={[remarkGfm]}
                    components={{
                      img: ({ src, title }) => (
                        <img
                          src={src ?? ''}
                          alt=""
                          title={title}
                          className="relative w-full rounded-lg border border-border"
                          style={{ margin: '2.5rem 0' }}
                          loading="lazy"
                        />
                      ),
                    }}
                  >
                    {cleaned}
                  </ReactMarkdown>
                );
              })}            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-14 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="text-xs font-bold tracking-widest uppercase block mb-4" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Topics
                </span>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?tag=${encodeURIComponent(tag)}`}
                      className="px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors hover:border-[#f5c518] hover:text-white"
                      style={{ border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.68)', background: 'var(--surface-card)', boxShadow: '0 2px 8px 0 rgba(0,0,0,0.5)' }}
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Author card */}
            {post.author && (
              <div className="mt-10 p-7 flex items-start gap-5" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', boxShadow: '0 8px 32px 0 rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)' }}>
                <div
                  className="w-14 h-14 flex-shrink-0 flex items-center justify-center text-xl font-black rounded-sm"
                  style={{ background: '#f5c518', color: '#111' }}
                >
                  {post.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'rgba(255,255,255,0.65)' }}>Written by</p>
                  <p className="text-base font-bold text-white">{post.author}</p>
                  <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    CEO &amp; CTO of WAVHub — building the Philippines' programmatic audio advertising infrastructure.
                  </p>
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-10">

              {/* Related posts */}
              {relatedPosts.length > 0 && (
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase block mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    Related articles
                  </span>
                  <div className="space-y-px" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                    {relatedPosts.map((rp) => (
                      <BlogCard key={rp.slug} post={rp} variant="compact" />
                    ))}
                  </div>
                </div>
              )}

              {/* Subscribe */}
              <div className="p-6" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', boxShadow: '0 8px 32px 0 rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)' }}>
                <span className="text-xs font-bold tracking-widest uppercase block mb-3" style={{ color: '#f5c518' }}>
                  Newsletter
                </span>
                <p className="text-sm font-bold text-white mb-1">Stay in the loop.</p>
                <p className="text-xs mb-5" style={{ color: 'rgba(255,255,255,0.68)' }}>
                  Get WAVHub insights delivered to your inbox.
                </p>
                <SubscribeForm variant="dark" />
              </div>

              {/* Back to blog */}
              <Link
                to="/blog"
                className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase transition-colors hover:text-[#f5c518]"
                style={{ color: 'rgba(255,255,255,0.65)' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                All articles
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Related posts (mobile) ────────────────────────────────────────────── */}
      {relatedPosts.length > 0 && (
        <div className="lg:hidden max-w-7xl mx-auto px-6 pb-14" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <span className="text-xs font-bold tracking-widest uppercase block mt-10 mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Related articles
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rp) => (
              <BlogCard key={rp.slug} post={rp} variant="default" />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
