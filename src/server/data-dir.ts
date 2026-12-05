/**
 * Where the site keeps files that must survive redeploys: blog posts written
 * in the admin and images uploaded to them.
 *
 * On Railway, mount a volume and set DATA_DIR to its path (for example /data).
 * Inside Airo the original locations are used.
 */
import { join } from 'node:path';

const DATA_DIR = process.env.DATA_DIR;

export const BLOG_POSTS_DIR = DATA_DIR ? join(DATA_DIR, 'blog-posts') : '/private/blog-posts';
export const BLOG_IMAGES_DIR = DATA_DIR
  ? join(DATA_DIR, 'blog-images')
  : '/shared-storage/public/assets/blog-images';
/** Public address the uploaded images are served from. */
export const BLOG_IMAGES_PUBLIC_PREFIX = '/airo-assets/uploads/blog-images';
