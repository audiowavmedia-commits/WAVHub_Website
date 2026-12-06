import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import { dirname, extname, join } from "node:path";
import { readFileSync } from "node:fs";
import compression from "compression";
import { rssHandler } from "./rss";

// <api-imports>
import admin__analytics__get from "./api/admin/analytics/GET";
import admin__blog_posts__get from "./api/admin/blog-posts/GET";
import admin__blog_posts__post from "./api/admin/blog-posts/POST";
import admin__blog_posts__slug__delete from "./api/admin/blog-posts/[slug]/DELETE";
import admin__blog_posts__slug__put from "./api/admin/blog-posts/[slug]/PUT";
import admin__hooks__get from "./api/admin/hooks/GET";
import admin__hooks__post from "./api/admin/hooks/POST";
import admin__hooks__id__delete from "./api/admin/hooks/[id]/DELETE";
import admin__hooks__id__stats__get from "./api/admin/hooks/[id]/stats/GET";
import admin__seed__post from "./api/admin/seed/POST";
import admin__subscribers__post from "./api/admin/subscribers/POST";
import admin__subscribers__import__post from "./api/admin/subscribers/import/POST";
import auth__action__get from "./api/auth/[action]/GET";
import auth__action__post from "./api/auth/[action]/POST";
import auth__action__detail__get from "./api/auth/[action]/[detail]/GET";
import auth__action__detail__post from "./api/auth/[action]/[detail]/POST";
import blog__upload_image__post from "./api/blog/upload-image/POST";
import blog_posts__get from "./api/blog-posts/GET";
import blog_posts__slug__get from "./api/blog-posts/[slug]/GET";
import contact__post from "./api/contact/POST";
import contact__formName__post from "./api/contact/[formName]/POST";
import h__get from "./api/h/GET";
import health__get from "./api/health/GET";
import newsletter__campaign__post from "./api/newsletter/campaign/POST";
import newsletter__log__get from "./api/newsletter/log/GET";
import newsletter__preview__get from "./api/newsletter/preview/GET";
import newsletter__send__post from "./api/newsletter/send/POST";
import newsletter__test__post from "./api/newsletter/test/POST";
import subscribers__get from "./api/subscribers/GET";
import subscribers__post from "./api/subscribers/POST";
import subscribers__unsubscribe__get from "./api/subscribers/unsubscribe/GET";
import subscribers__id__delete from "./api/subscribers/[id]/DELETE";
import subscribers__id__patch from "./api/subscribers/[id]/PATCH";
import track__click__get from "./api/track/click/GET";
import track__open__get from "./api/track/open/GET";
// </api-imports>
import { seoRoutes } from "../lib/seo-routes";
import { seedBlogDir, seedBlogImages } from "./blog-dir";
import {
	loadAdSenseRuntimeConfig,
	resolveAdSenseTextFile,
	type AdSenseRuntimeConfig,
} from "./adsense-manifest";
import { loadIndexNowKey } from "./indexnow-key";
import { isSystemHost } from "./seo-host";
import { createMediaAssetsMiddleware } from "../../export-plugins/media-assets-plugin";
import { BLOG_IMAGES_DIR, BLOG_IMAGES_PUBLIC_PREFIX } from "./data-dir";
import { ensureDatabaseSchema } from "./db/ensure-schema";
import { llmsTxtHandler, llmsFullTxtHandler, publishedPosts } from "./llms";
import { startWelcomeSequence, stopWelcomeSequence } from "./welcome-sequence-runner";
import { crawlerLog } from "./crawler-log";

export interface SsrRenderResult {
	html: string;
	head: string;
	status: number;
	redirect?: string;
}

export function registerAdSenseTextRoutes(app: Express, config: AdSenseRuntimeConfig): void {
	app.get("/ads.txt", (_req, res) => {
		const content = resolveAdSenseTextFile(config, "adsTxt");
		if (content === null) {
			res
				.status(404)
				.type("text/plain")
				.set("Cache-Control", "no-cache")
				.send("Not found\n");
			return;
		}
		res.type("text/plain").set("Cache-Control", "no-cache").send(content);
	});

	app.get("/app-ads.txt", (_req, res) => {
		const content = resolveAdSenseTextFile(config, "appAdsTxt");
		if (content === null) {
			res
				.status(404)
				.type("text/plain")
				.set("Cache-Control", "no-cache")
				.send("Not found\n");
			return;
		}
		res.type("text/plain").set("Cache-Control", "no-cache").send(content);
	});
}

export function renderSsrDocument(
	template: string,
	result: Pick<SsrRenderResult, "head" | "html">,
	adSenseConfig: Pick<AdSenseRuntimeConfig, "scriptHtml">,
): string {
	const head = [result.head, adSenseConfig.scriptHtml].filter(Boolean).join("\n");
	return template
		.replace("<!--app-head-->", () => head)
		.replace("<!--app-html-->", () => result.html);
}

function normalizeCommerceApiBaseUrlEnv() {
	if (process.env.GODADDY_API_BASE_URL) return;
	const hostOnly = process.env.VITE_GODADDY_API_HOST;
	if (!hostOnly) return;
	const normalizedHost = hostOnly.replace(/^https?:\/\//, "").trim();
	if (!normalizedHost) return;
	process.env.GODADDY_API_BASE_URL = `https://${normalizedHost}`;
}

normalizeCommerceApiBaseUrlEnv();

const app = express();
app.use(crawlerLog);

// Honour x-forwarded-* from the load balancer so req.protocol/req.hostname
// reflect the public-facing values. Express-maintained parsing respects the
// existing trust-proxy config; direct header reads would let a client spoof
// the sitemap origin in robots.txt.
app.set("trust proxy", true);

// One address per page: www.wavhub.global forwards to wavhub.global so search
// engines never see two copies of the site.
app.use((req, res, next) => {
	if (req.hostname === "www.wavhub.global" && req.path !== "/api/health") {
		res.redirect(301, `https://wavhub.global${req.originalUrl}`);
		return;
	}
	next();
});

// Permanent redirects for addresses Google still knows from earlier versions
// of the site (the old GoDaddy blog, retired product pages, alias routes).
const REDIRECTS: Record<string, string> = {
	"/home": "/",
	"/our-story-1": "/our-story",
	"/blogpostpage": "/blog",
	"/wav-blogs-and-insights": "/blog",
	"/wavnetwork-aos": "/advertisers",
	"/wavnetwork": "/advertisers",
	"/wavcom": "/advertisers",
	"/wavtpas": "/advertisers",
	"/schedule": "/contact-us",
	"/wavmerlaud-ip-fire-alarm": "/wavmerlaud",
};
app.use((req, res, next) => {
	if (req.method !== "GET" && req.method !== "HEAD") return next();
	const path = req.path.replace(/\/+$/, "") || "/";
	let target: string | undefined = REDIRECTS[path];
	if (!target && path.startsWith("/wav-blogs-and-insights/")) target = "/blog";
	if (!target && path.startsWith("/wavnetwork-aos")) target = "/advertisers";
	if (target) {
		res.redirect(301, target);
		return;
	}
	next();
});

// IndexNow: tells Bing (and the engines that share its feed) which pages to
// re-read after each production deploy. The key is also served as a file at
// /<key>.txt (public/), which is how the engines confirm we own the site.
const INDEXNOW_KEY = "b8e2ee386e339d3db10b423a41fbb568";
async function notifyIndexNow(): Promise<void> {
	if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production") return;
	const host = "wavhub.global";
	try {
		const posts = await publishedPosts();
		const urlList = [
			...seoRoutes.map((r) => `https://${host}${r.path}`),
			...posts.map((p) => `https://${host}/blog/${p.slug}`),
		];
		const res = await fetch("https://api.indexnow.org/indexnow", {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`, urlList }),
			signal: AbortSignal.timeout(10_000),
		});
		console.log("indexnow.notified", { status: res.status, urls: urlList.length });
	} catch (err) {
		console.error("indexnow.failed", { error: err instanceof Error ? err.message : String(err) });
	}
}

// Gzip/deflate all responses — reduces HTML, JSON, and text payloads by ~70%
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Parse raw text bodies for CSV import and plain-text endpoints
app.use(express.text({ type: ['text/csv', 'text/plain'], limit: '5mb' }));

// <api-registrations>
app.get("/api/admin/analytics", admin__analytics__get);
app.get("/api/admin/blog-posts", admin__blog_posts__get);
app.post("/api/admin/blog-posts", admin__blog_posts__post);
app.delete("/api/admin/blog-posts/:slug", admin__blog_posts__slug__delete);
app.put("/api/admin/blog-posts/:slug", admin__blog_posts__slug__put);
app.get("/api/admin/hooks", admin__hooks__get);
app.post("/api/admin/hooks", admin__hooks__post);
app.delete("/api/admin/hooks/:id", admin__hooks__id__delete);
app.get("/api/admin/hooks/:id/stats", admin__hooks__id__stats__get);
app.post("/api/admin/seed", admin__seed__post);
app.post("/api/admin/subscribers", admin__subscribers__post);
app.post("/api/admin/subscribers/import", admin__subscribers__import__post);
app.get("/api/auth/:action", auth__action__get);
app.post("/api/auth/:action", auth__action__post);
app.get("/api/auth/:action/:detail", auth__action__detail__get);
app.post("/api/auth/:action/:detail", auth__action__detail__post);
app.post("/api/blog/upload-image", blog__upload_image__post);
app.get("/api/blog-posts", blog_posts__get);
app.get("/api/blog-posts/:slug", blog_posts__slug__get);
app.post("/api/contact", contact__post);
app.post("/api/contact/:formName", contact__formName__post);
app.get("/api/h", h__get);
app.get("/api/health", health__get);
app.post("/api/newsletter/campaign", newsletter__campaign__post);
app.get("/api/newsletter/log", newsletter__log__get);
app.get("/api/newsletter/preview", newsletter__preview__get);
app.post("/api/newsletter/send", newsletter__send__post);
app.post("/api/newsletter/test", newsletter__test__post);
app.get("/api/subscribers", subscribers__get);
app.post("/api/subscribers", subscribers__post);
app.get("/api/subscribers/unsubscribe", subscribers__unsubscribe__get);
app.delete("/api/subscribers/:id", subscribers__id__delete);
app.patch("/api/subscribers/:id", subscribers__id__patch);
app.get("/api/track/click", track__click__get);
app.get("/api/track/open", track__open__get);
// </api-registrations>

// Error middleware must be registered AFTER the routes it protects; Express
// only passes errors to middleware defined later in the stack.
app.use("/api", (err: unknown, req: Request, res: Response, _next: NextFunction) => {
	// Always respond JSON on /api so clients parsing response.json() don't
	// receive Express's default HTML error page for non-Error throws.
	console.error("ssr.api.error", {
		url: req.url,
		error: err instanceof Error ? err.stack : String(err),
	});
	res.status(500).json({ error: "Internal server error" });
});

function baseUrl(req: Request): string {
	return `${req.protocol}://${req.hostname}`;
}

function escapeXml(s: string): string {
	return s.replace(/[&<>"']/g, (c) =>
		({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!,
	);
}

// Images uploaded in the blog editor, kept on the persistent data volume.
app.use(
	BLOG_IMAGES_PUBLIC_PREFIX,
	express.static(BLOG_IMAGES_DIR, { index: false, maxAge: "7d", fallthrough: true }),
);

// Serve /airo-assets/* images and videos (previously served by GoDaddy Airo)
// from airo-media.json and public/assets in the deployed app folder.
app.use("/airo-assets", (_req, res, next) => {
	res.set("Cache-Control", "public, max-age=86400");
	next();
});
app.use(createMediaAssetsMiddleware(() => process.cwd()));

app.get("/robots.txt", (req, res) => {
	if (isSystemHost(req)) {
		res
			.type("text/plain")
			.set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host")
			.send("User-agent: *\nDisallow: /\n");
		return;
	}
	const base = baseUrl(req);
	const body = [
		"# WAVHub — wavhub.global",
		"# Programmatic Audio Advertising Network, Philippines",
		"",
		"# ── All crawlers: full access ─────────────────────────────────────────────────",
		"User-agent: *",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"Disallow: /unsubscribe",
		"",
		"# ── Google ────────────────────────────────────────────────────────────────────",
		"User-agent: Googlebot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"Disallow: /unsubscribe",
		"",
		"User-agent: Googlebot-Image",
		"Allow: /",
		"",
		"User-agent: Googlebot-Video",
		"Allow: /",
		"",
		"User-agent: Google-InspectionTool",
		"Allow: /",
		"",
		"# ── Bing / Microsoft ──────────────────────────────────────────────────────────",
		"User-agent: Bingbot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"Disallow: /unsubscribe",
		"Crawl-delay: 1",
		"",
		"User-agent: msnbot",
		"Allow: /",
		"",
		"User-agent: adidxbot",
		"Allow: /",
		"",
		"# ── Brave Search ─────────────────────────────────────────────────────────────",
		"User-agent: Brave",
		"Allow: /",
		"",
		"# ── DuckDuckGo ───────────────────────────────────────────────────────────────",
		"User-agent: DuckDuckBot",
		"Allow: /",
		"",
		"# ── Yandex ───────────────────────────────────────────────────────────────────",
		"User-agent: YandexBot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"",
		"# ── Baidu ────────────────────────────────────────────────────────────────────",
		"User-agent: Baiduspider",
		"Allow: /",
		"",
		"# ── Naver (South Korea) ──────────────────────────────────────────────────────",
		"User-agent: Yeti",
		"Allow: /",
		"",
		"# ── Sogou (China) ────────────────────────────────────────────────────────────",
		"User-agent: Sogou web spider",
		"Allow: /",
		"",
		"# ── Mojeek ───────────────────────────────────────────────────────────────────",
		"User-agent: MojeekBot",
		"Allow: /",
		"",
		"# ── Ecosia ───────────────────────────────────────────────────────────────────",
		"User-agent: Ecosia",
		"Allow: /",
		"",
		"# ── SEO / Audit crawlers (allow for discoverability) ─────────────────────────",
		"User-agent: SemrushBot",
		"Allow: /",
		"Crawl-delay: 2",
		"",
		"User-agent: AhrefsBot",
		"Allow: /",
		"Crawl-delay: 2",
		"",
		"User-agent: MJ12bot",
		"Allow: /",
		"Crawl-delay: 2",
		"",
		"User-agent: DotBot",
		"Allow: /",
		"Crawl-delay: 2",
		"",
		"# ── AI Crawlers — explicitly allowed ─────────────────────────────────────────",
		"# OpenAI / ChatGPT",
		"User-agent: GPTBot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"",
		"User-agent: ChatGPT-User",
		"Allow: /",
		"",
		"User-agent: OAI-SearchBot",
		"Allow: /",
		"",
		"# Anthropic / Claude",
		"User-agent: ClaudeBot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"",
		"User-agent: Claude-Web",
		"Allow: /",
		"",
		"User-agent: anthropic-ai",
		"Allow: /",
		"",
		"# Perplexity AI",
		"User-agent: PerplexityBot",
		"Allow: /",
		"Disallow: /admin",
		"Disallow: /admin/",
		"Disallow: /api/",
		"",
		"# Google Gemini / AI Overview / Vertex AI",
		"User-agent: Google-Extended",
		"Allow: /",
		"",
		"User-agent: Googlebot-AI",
		"Allow: /",
		"",
		"# xAI / Grok",
		"User-agent: Grok",
		"Allow: /",
		"",
		"User-agent: xAI",
		"Allow: /",
		"",
		"# DeepSeek",
		"User-agent: DeepSeek",
		"Allow: /",
		"",
		"User-agent: DeepSeekBot",
		"Allow: /",
		"",
		"# Meta AI",
		"User-agent: FacebookBot",
		"Allow: /",
		"",
		"User-agent: meta-externalagent",
		"Allow: /",
		"",
		"# Apple",
		"User-agent: Applebot",
		"Allow: /",
		"",
		"User-agent: Applebot-Extended",
		"Allow: /",
		"",
		"# You.com",
		"User-agent: YouBot",
		"Allow: /",
		"",
		"# Cohere AI",
		"User-agent: cohere-ai",
		"Allow: /",
		"",
		"# Mistral AI / Le Chat",
		"User-agent: MistralBot",
		"Allow: /",
		"",
		"# Exa AI (neural search)",
		"User-agent: Exa",
		"Allow: /",
		"",
		"User-agent: ExaBot",
		"Allow: /",
		"",
		"# Phind (developer AI search)",
		"User-agent: PhindBot",
		"Allow: /",
		"",
		"# Kagi Search",
		"User-agent: KagiBot",
		"Allow: /",
		"",
		"# Tavily AI",
		"User-agent: Tavily",
		"Allow: /",
		"",
		"# Common AI research / training crawlers",
		"User-agent: CCBot",
		"Allow: /",
		"",
		"# Diffbot (knowledge graph)",
		"User-agent: Diffbot",
		"Allow: /",
		"",
		"# Bytedance / TikTok AI",
		"User-agent: Bytespider",
		"Allow: /",
		"",
		"# Amazon Alexa / Rufus / Bedrock",
		"User-agent: Amazonbot",
		"Allow: /",
		"",
		"# Huawei / PetalBot",
		"User-agent: PetalBot",
		"Allow: /",
		"",
		"# ── Sitemaps ─────────────────────────────────────────────────────────────────",
		`Sitemap: ${base}/sitemap.xml`,
		"",
	].join("\n");
	res.type("text/plain").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(body);
});

app.get("/sitemap.xml", async (req, res) => {
	if (isSystemHost(req)) {
		const empty = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n`;
		res.type("application/xml").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(empty);
		return;
	}
	const base = baseUrl(req);
	// Static pages come from the page registry; blog posts are read at request
	// time so a post published in the admin appears without a rebuild.
	const posts = await publishedPosts().catch(() => []);
	const entries = [
		...seoRoutes,
		...posts.map((p) => ({
			path: `/blog/${p.slug}`,
			lastmod: (p.updatedAt || p.publishedAt || "").slice(0, 10) || undefined,
			changefreq: "monthly" as const,
			priority: 0.7,
		})),
	];
	const urls = entries
		.map((r) => {
			const parts = [`    <loc>${escapeXml(`${base}${r.path}`)}</loc>`];
			if (r.lastmod) parts.push(`    <lastmod>${escapeXml(r.lastmod)}</lastmod>`);
			if (r.changefreq) parts.push(`    <changefreq>${r.changefreq}</changefreq>`);
			if (r.priority !== undefined) parts.push(`    <priority>${r.priority.toFixed(1)}</priority>`);
			return `  <url>\n${parts.join("\n")}\n  </url>`;
		})
		.join("\n");
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	res.type("application/xml").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(body);
});

app.get("/llms.txt", llmsTxtHandler);
app.get("/llms-full.txt", llmsFullTxtHandler);
app.get("/feed.xml", rssHandler);

if (import.meta.env.PROD) {
	// Seed /private/blog-posts/ with pre-authored posts from the source tree.
	// This runs once at startup and only copies files that don't already exist,
	// so admin-created or admin-edited posts are never overwritten.
	// Create database tables on a fresh database (no effect when they exist).
	ensureDatabaseSchema().catch((err) => {
		console.error('db.schema.failed', err instanceof Error ? err.message : String(err));
	});

	seedBlogDir().catch((err) => {
		console.error('blog-dir.seed.failed', err instanceof Error ? err.message : String(err));
	});

	seedBlogImages().catch((err) => {
		console.error('blog-dir.seed-images.failed', err instanceof Error ? err.message : String(err));
	});

	// Start the welcome email drip sequence poller (Day 3 + Day 7 follow-ups).
	startWelcomeSequence();

	const __dirname = dirname(fileURLToPath(import.meta.url));
	const clientDir = join(__dirname, "client");
	const adSenseRuntimeConfig = loadAdSenseRuntimeConfig(__dirname);
	const indexNowKey = loadIndexNowKey(__dirname);

	registerAdSenseTextRoutes(app, adSenseRuntimeConfig);

	if (indexNowKey !== null) {
		app.get(`/${indexNowKey}.txt`, (_req, res) => {
			res.type("text/plain").set("Cache-Control", "public, max-age=86400").send(indexNowKey);
		});
	}

	app.use(
		express.static(clientDir, {
			index: false,
			setHeaders(res, filePath) {
				res.set(
					"Cache-Control",
					filePath.includes("/assets/")
						? "public, max-age=31536000, immutable"
						: "no-cache",
				);
			},
		}),
	);

	// A page file that no longer exists means the visitor's open tab is from an
	// older version of the site. Answer with a tiny script that reloads the tab
	// (once) so they land on the current version instead of seeing an error.
	app.get(/^\/assets\/.+\.js$/, (_req, res) => {
		res
			.status(200)
			.type("application/javascript")
			.set("Cache-Control", "no-store")
			.send(
				"try{if(!sessionStorage.getItem('wavhub:stale-reload')){sessionStorage.setItem('wavhub:stale-reload','1');location.reload();}}catch(e){location.reload();}\nexport default function StaleVersion(){return null}\n",
			);
	});

	app.use((_req, res, next) => {
		res.set("Cache-Control", "no-cache");
		next();
	});

	let template: string;
	try {
		template = readFileSync(join(clientDir, "index.html"), "utf-8");
	} catch (err) {
		console.error("ssr.template.load-failed", {
			path: join(clientDir, "index.html"),
			error: err instanceof Error ? err.message : String(err),
		});
		process.exit(1);
	}
	if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
		// Fail fast at boot, same as a template load failure above: without
		// markers, every .replace() call on the render path is a no-op and we
		// would serve a shell with no <head> content and no rendered body on
		// every request. Preferring process.exit over a degraded mode ensures
		// an operator notices and fixes the build rather than serving broken
		// SEO-invisible pages indefinitely.
		console.error("ssr.template.markers-missing", {
			hasHead: template.includes("<!--app-head-->"),
			hasHtml: template.includes("<!--app-html-->"),
		});
		process.exit(1);
	}
	const fallbackShell = template
		.replace("<!--app-head-->", "")
		.replace("<!--app-html-->", "");

	// Resolve the SSR module once into a stable render function. A failed
	// load is unrecoverable at runtime - exiting lets the container
	// scheduler restart with a clean slate rather than leaving the server
	// to serve silent 503s indefinitely against a single startup log.
	let renderFn: ((url: string, siteOrigin?: string) => Promise<SsrRenderResult>) | null = null;

	// In-memory SSR page cache for static/semi-static public pages.
	// Keyed by `${hostname}:${path}`. Entries expire after 60 seconds so
	// content changes (new blog posts, admin edits) are visible quickly.
	// Only 200 responses with no query string are cached; API, admin, and
	// dynamic routes are excluded.
	const SSR_CACHE_TTL_MS = 60_000;
	const SSR_CACHE_MAX = 100;
	// Pages with loaders that fetch live data (homepage fetches blog posts)
	// get a shorter TTL so new posts appear within 30 s.
	const SSR_CACHE_DYNAMIC_TTL_MS = 30_000;
	const DYNAMIC_PATHS = new Set(["/", "/home", "/blog"]);
	interface SsrCacheEntry { html: string; head: string; status: number; ts: number; }
	const ssrCache = new Map<string, SsrCacheEntry>();

	function ssrCacheKey(req: Request): string | null {
		// Only cache GET requests with no query string on public paths
		if (req.method !== "GET") return null;
		if (req.path.startsWith("/api") || req.path.startsWith("/admin")) return null;
		if (Object.keys(req.query).length > 0) return null;
		return `${req.hostname}:${req.path}`;
	}

	function ssrCacheGet(key: string): SsrCacheEntry | null {
		const entry = ssrCache.get(key);
		if (!entry) return null;
		const ttl = DYNAMIC_PATHS.has(key.split(":")[1] ?? "") ? SSR_CACHE_DYNAMIC_TTL_MS : SSR_CACHE_TTL_MS;
		if (Date.now() - entry.ts > ttl) { ssrCache.delete(key); return null; }
		return entry;
	}

	function ssrCacheSet(key: string, entry: Omit<SsrCacheEntry, "ts">): void {
		// Evict oldest entry when at capacity
		if (ssrCache.size >= SSR_CACHE_MAX) {
			const oldest = ssrCache.keys().next().value;
			if (oldest) ssrCache.delete(oldest);
		}
		ssrCache.set(key, { ...entry, ts: Date.now() });
	}
	const SSR_MODULE_LOAD_TIMEOUT_MS = 30_000;
	const loadTimeout = setTimeout(() => {
		if (renderFn !== null) return;
		console.error("ssr.module.load-timeout", {
			timeoutMs: SSR_MODULE_LOAD_TIMEOUT_MS,
		});
		process.exit(1);
	}, SSR_MODULE_LOAD_TIMEOUT_MS);
	loadTimeout.unref();
	import("../entry-server").then(
		(mod) => {
			clearTimeout(loadTimeout);
			renderFn = mod.render;
		},
		(err) => {
			clearTimeout(loadTimeout);
			console.error("ssr.module.load-failed", {
				error: err instanceof Error ? err.stack : String(err),
			});
			process.exit(1);
		},
	);

	app.get(/.*/, async (req, res, next) => {
		if (req.method !== "GET") return next();
		if (req.path.startsWith("/api")) return next();
		if (extname(req.path)) return next();
		const sendFallback = () =>
			res
				.status(503)
				.set("Content-Type", "text/html; charset=utf-8")
				.set("Cache-Control", "no-store")
				.send(fallbackShell);
		if (renderFn === null) {
			// Module not yet resolved; fall back without logging to avoid startup
			// noise before the first render is even possible. A terminal load
			// failure (import reject or 30s timeout) process.exit(1)s from the
			// loader above, so this branch is only the brief warmup window.
			return sendFallback();
		}
		try {
			// ── SSR page cache ────────────────────────────────────────────────
			const cacheKey = ssrCacheKey(req);
			if (cacheKey) {
				const cached = ssrCacheGet(cacheKey);
				if (cached) {
					const seoHead = isSystemHost(req)
						? `<meta name="robots" content="noindex,nofollow">`
						: ""; // each page sets its own canonical link
					const out = renderSsrDocument(
						template,
						{ ...cached, head: seoHead + cached.head },
						adSenseRuntimeConfig,
					);
					res
						.status(cached.status)
						.set("Content-Type", "text/html; charset=utf-8")
						.set("Cache-Control", "no-cache")
						.send(out);
					return;
				}
			}
			// ─────────────────────────────────────────────────────────────────
			const result = await renderFn(
				req.url,
				`${req.protocol}://${req.hostname}`,
			);
			if (result.redirect) {
				// Redirect thrown from a loader/action surfaces as a Response.
				// Forward it so the browser actually navigates to the new URL
				// instead of seeing an empty shell with a stale status.
				res.redirect(result.status, result.redirect);
				return;
			}
			if (!result.html) {
				// A non-redirect Response was thrown from a loader (e.g.
				// `throw new Response(null, { status: 404 })`). renderToString
				// produced no markup, so we have a real status but no body.
				// Log so the case is observable in ops dashboards, and mark
				// no-store so CDNs don't cache an empty page as a valid hit.
				// User-visible 404 / error pages should come from a route
				// errorElement, not from this fallback path.
				console.error("ssr.render.error-response", {
					url: req.url,
					status: result.status,
				});
				res
					.status(result.status)
					.set("Content-Type", "text/html; charset=utf-8")
					.set("Cache-Control", "no-store")
					.send(fallbackShell);
				return;
			}
			// Per-host SEO injection. System URLs get a noindex meta so
			// crawlers drop them from the index over time; customer-attached
			// hosts get a self-canonical link so search engines treat them
			// as authoritative for the rendered content.
			const seoHead = isSystemHost(req)
				? `<meta name="robots" content="noindex,nofollow">`
				: ""; // each page sets its own canonical link
			// Function replacements disable String.replace's $-special sequences
			// ($&, $', $`, $$) so user-authored titles / JSON-LD like
			// "Save $& today" insert literally instead of being interpolated.
			const out = renderSsrDocument(
				template,
				{ ...result, head: seoHead + result.head },
				adSenseRuntimeConfig,
			);
			// Store successful 200 renders in the SSR cache
			if (cacheKey && result.status === 200) {
				ssrCacheSet(cacheKey, { html: result.html, head: result.head, status: result.status });
			}
			res
				.status(result.status)
				.set("Content-Type", "text/html; charset=utf-8")
				.set("Cache-Control", "no-cache")
				.send(out);
		} catch (err) {
			// 503 surfaces the failure in CDN/monitoring without caching a broken
			// page as success. console.error (not warn) puts it at the right log
			// level for the observability pipeline to alert on.
			console.error("ssr.render.failed", {
				url: req.url,
				// Log the full stack — React's renderToString annotates it with
				// the failing component's call tree, which the message alone
				// discards.
				error: err instanceof Error ? err.stack : String(err),
			});
			sendFallback();
		}
	});

	const shutdown = async (signal: string) => {
		console.log(`Got ${signal}, shutting down gracefully...`);
		stopWelcomeSequence();
		// Scope the ERR_MODULE_NOT_FOUND suppression to the import() only.
		// A closeConnection() failure that happens to carry the same code
		// (unlikely but possible for wrapped errors) must not be silently
		// swallowed - it indicates a real db-close failure worth logging.
		let mod: { closeConnection?: () => Promise<void> | void } | null = null;
		try {
			const dbClient = "./db/client" + ".js";
			// Source-literal optional module path; no request, environment, or user input reaches import().
			// eslint-disable-next-line no-unsanitized/method
			mod = await import(/* @vite-ignore */ dbClient);
		} catch (error: unknown) {
			const code = (error as { code?: string } | null)?.code;
			if (code !== "ERR_MODULE_NOT_FOUND") {
				console.error("ssr.shutdown.db-import-failed", {
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}
		if (mod && typeof mod.closeConnection === "function") {
			try {
				await mod.closeConnection();
				console.log("Database connections closed");
			} catch (error: unknown) {
				console.error("ssr.shutdown.db-close-failed", {
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}
		process.exit(0);
	};

	(["SIGTERM", "SIGINT"] as const).forEach((signal) => {
		process.once(signal, () => {
			void shutdown(signal);
		});
	});

	const rawPort = process.env.PORT || "3000";
	const port = parseInt(rawPort, 10);
	if (!Number.isInteger(port) || port <= 0 || port > 65535) {
		// parseInt("abc") returns NaN; passing that to app.listen throws
		// synchronously before the server.on("error") handler below can catch
		// it. Fail fast with an actionable log rather than a cryptic crash.
		console.error("ssr.server.invalid-port", { rawPort });
		process.exit(1);
	}
	const host = process.env.HOST || "0.0.0.0";
	const server = app.listen(port, host, () => {
		void notifyIndexNow();
		console.log(`Server listening on http://${host}:${port}`);
	});
	server.on("error", (err: NodeJS.ErrnoException) => {
		console.error("ssr.server.listen-failed", {
			port,
			host,
			code: err.code,
			error: err.message,
		});
		process.exit(1);
	});
}

export default app;
