import type { BlogPost } from '../../lib/blog';
import BlogCard from './BlogCard';

interface BlogGridProps {
  posts: BlogPost[];
  variant?: 'default' | 'horizontal' | 'minimal' | 'compact';
  columns?: 2 | 3 | 4;
}

export default function BlogGrid({ posts, variant = 'default', columns = 3 }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>No posts yet.</p>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="space-y-px" style={{ background: '#222' }}>
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} variant="horizontal" />
        ))}
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <div>
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} variant="minimal" />
        ))}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="space-y-px" style={{ background: '#222' }}>
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} variant="compact" />
        ))}
      </div>
    );
  }

  const colClass = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return (
    <div className={`grid ${colClass} gap-px`} style={{ background: '#222' }}>
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} variant="default" />
      ))}
    </div>
  );
}
