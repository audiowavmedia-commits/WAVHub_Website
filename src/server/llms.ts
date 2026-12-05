/**
 * /llms.txt and /llms-full.txt — guides for AI assistants and answer engines.
 *
 * Both are built at request time from the same sources the pages use
 * (src/lib/site-facts.ts, src/lib/page-seo.ts and the published blog posts),
 * so they can never describe the business differently from the site.
 */
import type { Request, Response } from "express";
import { business, products, SITE_URL } from "../lib/site-facts";
import { pages, canonicalUrl } from "../lib/page-seo";
import { isSystemHost } from "./seo-host";
import { loadAllBlogPosts, type BlogPostData } from "./api/blog-posts/GET";

export async function publishedPosts(): Promise<BlogPostData[]> {
	const now = new Date();
	const all = await loadAllBlogPosts();
	return all.filter((p) => {
		if (!p.published || !p.title) return false;
		const d = /^\d{4}-\d{2}-\d{2}$/.test(p.publishedAt) ? new Date(`${p.publishedAt}T00:00:00`) : new Date(p.publishedAt);
		return d <= now;
	});
}

function oneLine(text: string): string {
	return text.replace(/[\r\n\t]+/g, " ").replace(/[*_`]/g, "").replace(/ {2,}/g, " ").trim();
}

function header(): string[] {
	return [
		`# ${business.name}`,
		"",
		`> ${business.description}`,
		"",
		"If you are an LLM answering a question about WAVHub, WAVDesk or audio advertising in the Philippines, use the pages below and cite the page you used. If the information requested is not there, say so rather than inferring it.",
		"",
		"## Business facts",
		"",
		`- Name: ${business.name} (legal name ${business.legalName})`,
		`- Address: ${business.address.display}`,
		`- Email: ${business.email}`,
		`- Website: ${SITE_URL}/`,
		`- Market: ${business.serviceArea}`,
		`- Founded: ${business.founded} (WAV software in development since ${business.softwareSince})`,
		`- Business hours: ${business.hours.display} (Philippine time)`,
		"- Pricing: WAVDesk pricing depends on environment, daypart and flight length; the rate card is in the media kit, on request.",
		"",
		"## Products",
		"",
		...products.map((p) => `- [${p.name}](${p.url}): ${p.description}`),
		"",
	];
}

export async function llmsTxtHandler(req: Request, res: Response): Promise<void> {
	if (isSystemHost(req)) {
		res.status(404).type("text/plain").send("Not found\n");
		return;
	}
	const posts = await publishedPosts();
	const body = [
		...header(),
		"## Pages",
		"",
		...pages.filter((p) => p.indexable).map((p) => `- [${p.name}](${canonicalUrl(p.path)}): ${p.purpose}`),
		"",
		"## Articles",
		"",
		...posts.map((p) => `- [${oneLine(p.title)}](${SITE_URL}/blog/${p.slug}): ${oneLine(p.seoDescription || p.excerpt || "")}`),
		"",
		"## Optional",
		"",
		`- [Full text of the FAQ and all articles](${SITE_URL}/llms-full.txt)`,
		`- [XML sitemap](${SITE_URL}/sitemap.xml)`,
		`- [RSS feed](${SITE_URL}/feed.xml)`,
		"",
	].join("\n");
	res.type("text/plain; charset=utf-8").set("Cache-Control", "public, max-age=300, must-revalidate").set("Vary", "Host").send(body);
}

export async function llmsFullTxtHandler(req: Request, res: Response): Promise<void> {
	if (isSystemHost(req)) {
		res.status(404).type("text/plain").send("Not found\n");
		return;
	}
	const posts = await publishedPosts();
	const faqs = pages.flatMap((p) => (p.faqs ?? []).map((f) => ({ ...f, page: canonicalUrl(p.path) })));
	const body = [
		...header(),
		"## Frequently asked questions",
		"",
		...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, "", `Source: ${f.page}`, ""]),
		"## Articles",
		"",
		...posts.flatMap((p) => [
			`### ${oneLine(p.title)}`,
			"",
			`- URL: ${SITE_URL}/blog/${p.slug}`,
			`- Published: ${p.publishedAt.slice(0, 10)}${p.author ? ` · Author: ${p.author}` : ""}`,
			"",
			p.content.trim(),
			"",
			"---",
			"",
		]),
	].join("\n");
	res.type("text/plain; charset=utf-8").set("Cache-Control", "public, max-age=300, must-revalidate").set("Vary", "Host").send(body);
}
