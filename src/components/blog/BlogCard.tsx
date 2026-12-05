import { Link } from 'react-router';
import type { BlogPost } from '../../lib/blog';
import { formatPostDate, calculateReadingTime } from '../../lib/blog';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'featured' | 'horizontal' | 'minimal' | 'compact';
}

export default function BlogCard({ post, variant = 'default' }: BlogCardProps) {
  const readingTime = calculateReadingTime(post.content);
  const formattedDate = formatPostDate(post.publishedAt, 'short');

  // ─── FEATURED — full-bleed hero card (used for the top post) ───────────────
  if (variant === 'featured') {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group relative block overflow-hidden rounded-none"
        style={{ minHeight: '560px' }}
      >
        {/* Background image */}
        <div className="absolute inset-0">
          {post.featuredImage ? (
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
          ) : (
            <div className="w-full h-full" style={{ background: '#1a1a1a' }} />
          )}
        </div>

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(17,17,17,0.97) 0%, rgba(17,17,17,0.75) 45%, rgba(17,17,17,0.15) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12" style={{ minHeight: '560px' }}>
          <div className="max-w-2xl">
            {post.category && (
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-sm"
                style={{ background: '#f5c518', color: '#111' }}
              >
                {post.category}
              </span>
            )}
            <h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black leading-tight text-white mb-4 group-hover:text-[#f5c518] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {post.title}
            </h2>
            {post.excerpt && (
              <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {post.excerpt}
              </p>
            )}
            <div className="flex items-center gap-4 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {post.author && <span className="text-white/70">{post.author}</span>}
              {post.author && <span>·</span>}
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              <span>·</span>
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // ─── HORIZONTAL — wide card for secondary featured row ─────────────────────
  if (variant === 'horizontal') {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group flex gap-0 overflow-hidden rounded-xl transition-all duration-300"
        style={{
          background: 'var(--surface-card)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: 'var(--shadow-md), var(--inset-highlight)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-gold-sm), var(--inset-highlight-gold)';
          e.currentTarget.style.borderColor = 'rgba(245,197,24,0.2)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-md), var(--inset-highlight)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {post.featuredImage && (
          <div className="w-40 md:w-52 flex-shrink-0 overflow-hidden">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            {post.category && (
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
                {post.category}
              </span>
            )}
            <h3
              className="text-base font-bold text-white mt-2 leading-snug group-hover:text-[#f5c518] transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {post.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 mt-3 text-xs font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <time dateTime={post.publishedAt}>{formattedDate}</time>
            <span>·</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </Link>
    );
  }

  // ─── MINIMAL — text-only list item ─────────────────────────────────────────
  if (variant === 'minimal') {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group block py-5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {post.category && (
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
                {post.category}
              </span>
            )}
            <h3
              className="text-base font-bold text-white mt-1 leading-snug group-hover:text-[#f5c518] transition-colors truncate"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {post.title}
            </h3>
            <div className="flex items-center gap-2 mt-2 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              <span>·</span>
              <span>{readingTime} min read</span>
            </div>
          </div>
          {post.featuredImage && (
            <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-sm">
              <img
                src={post.featuredImage}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
        </div>
      </Link>
    );
  }

  // ─── COMPACT — small card for sidebar / related ─────────────────────────────
  if (variant === 'compact') {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group block overflow-hidden rounded-xl transition-all duration-300"
        style={{
          background: 'var(--surface-card)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: 'var(--shadow-md), var(--inset-highlight)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-gold-sm), var(--inset-highlight-gold)';
          e.currentTarget.style.borderColor = 'rgba(245,197,24,0.2)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-md), var(--inset-highlight)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {post.featuredImage && (
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-4">
          {post.category && (
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
              {post.category}
            </span>
          )}
          <h3
            className="text-sm font-bold text-white mt-2 leading-snug group-hover:text-[#f5c518] transition-colors line-clamp-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {post.title}
          </h3>
          <div className="flex items-center gap-2 mt-3 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <time dateTime={post.publishedAt}>{formattedDate}</time>
            <span>·</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </Link>
    );
  }

  // ─── DEFAULT — standard editorial card ─────────────────────────────────────
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-xl transition-all duration-300"
      style={{
        background: 'var(--surface-card)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: 'var(--shadow-lg), var(--inset-highlight)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-gold), var(--inset-highlight-gold)';
        e.currentTarget.style.borderColor = 'rgba(245,197,24,0.22)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-lg), var(--inset-highlight)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {post.featuredImage ? (
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            style={{ boxShadow: '0 4px 16px 0 rgba(0,0,0,0.6)' }}
          />
        </div>
      ) : (
        <div className="aspect-[16/9]" style={{ background: 'var(--surface-float)' }} />
      )}
      <div className="p-6">
        {post.category && (
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#f5c518' }}>
            {post.category}
          </span>
        )}
        <h3
          className="text-lg font-bold text-white mt-3 leading-snug group-hover:text-[#f5c518] transition-colors line-clamp-2"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed mt-2 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3 mt-5 pt-5 text-xs font-medium" style={{ borderTop: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.35)' }}>
          {post.author && <span style={{ color: 'rgba(255,255,255,0.55)' }}>{post.author}</span>}
          {post.author && <span>·</span>}
          <time dateTime={post.publishedAt}>{formattedDate}</time>
          <span>·</span>
          <span>{readingTime} min read</span>
        </div>
      </div>
    </Link>
  );
}
