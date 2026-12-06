/**
 * blog-dir.ts
 *
 * Single source of truth for the blog post directory path.
 *
 * STRATEGY
 * ─────────
 * Blog posts must survive across deploys AND be writable at runtime (admin CMS).
 * We use /private/blog-posts/ as the live runtime store — it persists across
 * restarts and deployments.
 *
 * On every server startup, seedBlogDir() seeds /private/blog-posts/ from the
 * bundled snapshot in dist/blog-posts/ (copied there by the build script).
 * Only files that don't already exist in /private/ are copied, so admin-created
 * or admin-edited posts are never overwritten.
 *
 * PATH RESOLUTION
 * ───────────────
 * In PRODUCTION the server bundle is at dist/server.bundle.mjs.
 * import.meta.url resolves to file:///app/dist/server.bundle.mjs
 * dirname → /app/dist  →  join(dirname, 'blog-posts') = /app/dist/blog-posts ✓
 *
 * In DEVELOPMENT (Vite dev server via ssrLoadModule) import.meta.url resolves
 * to the source file, so we fall back to process.cwd() + src/content/data/blog.
 */

import { readdir, mkdir, copyFile, access, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

/** Persistent runtime directory — survives deploys */
import { BLOG_IMAGES_DIR, BLOG_POSTS_DIR } from './data-dir';

const PRIVATE_BLOG_DIR = BLOG_POSTS_DIR;

/**
 * Returns the bundled snapshot directory.
 * In production: dist/blog-posts/ (next to server.bundle.mjs)
 * In dev: src/content/data/blog/
 */
function getBundledBlogDir(): string {
  try {
    const __filename = fileURLToPath(import.meta.url);
    const distDir = dirname(__filename); // /app/dist in prod, src/server in dev
    if (IS_PRODUCTION) {
      return join(distDir, 'blog-posts');
    }
    // dev: src/server/../../src/content/data/blog = src/content/data/blog
    return join(distDir, '..', '..', 'src', 'content', 'data', 'blog');
  } catch {
    return join(process.cwd(), 'src', 'content', 'data', 'blog');
  }
}

/** Returns the directory where blog post JSON files should be read/written at runtime */
export function getBlogDir(): string {
  return IS_PRODUCTION ? PRIVATE_BLOG_DIR : getBundledBlogDir();
}

/**
 * On server startup: ensure /private/blog-posts/ exists and contains all
 * bundled posts.  Posts already in /private/ are NOT overwritten.
 */
async function isNewerWavpressCopy(bundled: string, onVolume: string): Promise<boolean> {
  try {
    const repo = JSON.parse(await readFile(bundled, 'utf-8')) as { source?: string; updatedAt?: string };
    if (repo.source !== 'wavpress' || !repo.updatedAt) return false;
    const live = JSON.parse(await readFile(onVolume, 'utf-8')) as { updatedAt?: string };
    return !live.updatedAt || new Date(repo.updatedAt).getTime() > new Date(live.updatedAt).getTime();
  } catch {
    return false;
  }
}

export async function seedBlogDir(): Promise<void> {
  const targetDir = PRIVATE_BLOG_DIR;
  const sourceDir = getBundledBlogDir();

  try {
    await mkdir(targetDir, { recursive: true });
  } catch {
    // already exists — fine
  }

  let sourceFiles: string[] = [];
  try {
    sourceFiles = (await readdir(sourceDir)).filter((f) => f.endsWith('.json'));
  } catch {
    // bundled snapshot not accessible — nothing to seed (shouldn't happen in prod)
    console.warn('blog-dir.seed: bundled snapshot not found at', sourceDir);
    return;
  }

  let seeded = 0;
  for (const file of sourceFiles) {
    const dest = join(targetDir, file);
    const alreadyExists = await access(dest).then(() => true).catch(() => false);
    // Posts published from WAVPress (source: "wavpress") are kept in the repo
    // as the source of truth: when the repo copy is newer than the copy on
    // the volume, it replaces it, so edits and unpublishing made in WAVPress
    // reach the live site on the next deploy.
    if (alreadyExists && (await isNewerWavpressCopy(join(sourceDir, file), dest))) {
      try {
        await copyFile(join(sourceDir, file), dest);
        seeded++;
      } catch (err) {
        console.warn('blog-dir.seed: failed to update', file, err);
      }
      continue;
    }
    if (!alreadyExists) {
      try {
        await copyFile(join(sourceDir, file), dest);
        seeded++;
      } catch (err) {
        console.warn('blog-dir.seed: failed to copy', file, err);
      }
    }
  }

  if (seeded > 0) {
    console.log(`blog-dir.seed: seeded ${seeded} post(s) into ${targetDir}`);
  }
}

/**
 * On server startup: copy the bundled blog images (uploaded in the admin
 * before the move from Airo) into the uploads folder. Existing files are
 * never overwritten.
 */
export async function seedBlogImages(): Promise<void> {
  const sourceDir = join(getBundledBlogDir(), '..', 'blog-images');
  let files: string[] = [];
  try {
    files = await readdir(sourceDir);
  } catch {
    return; // nothing bundled
  }
  await mkdir(BLOG_IMAGES_DIR, { recursive: true }).catch(() => {});
  for (const file of files) {
    const dest = join(BLOG_IMAGES_DIR, file);
    const exists = await access(dest).then(() => true).catch(() => false);
    if (!exists) {
      await copyFile(join(sourceDir, file), dest).catch((err) => {
        console.warn('blog-dir.seed-images: failed to copy', file, err);
      });
    }
  }
}
