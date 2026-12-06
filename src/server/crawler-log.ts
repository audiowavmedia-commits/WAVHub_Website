import type { NextFunction, Request, Response } from "express";

/**
 * Records visits from search-engine and AI crawlers (which don't run the analytics script)
 * and sends them to WAVSite Analytics over Railway's private network. Fire-and-forget:
 * it never delays or breaks a page response. Only the bot name, path and status are sent.
 */
const BOTS: [RegExp, string][] = [
	[/GPTBot/i, "GPTBot (OpenAI training)"],
	[/OAI-SearchBot/i, "OAI-SearchBot (ChatGPT search)"],
	[/ChatGPT-User/i, "ChatGPT-User (ChatGPT browsing)"],
	[/PerplexityBot/i, "PerplexityBot"],
	[/Perplexity-User/i, "Perplexity-User"],
	[/ClaudeBot/i, "ClaudeBot (Anthropic)"],
	[/Claude-User|Claude-SearchBot|anthropic-ai/i, "Claude-User (Claude browsing)"],
	[/Google-Extended|GoogleOther|Google-CloudVertexBot/i, "Google AI (GoogleOther)"],
	[/Googlebot/i, "Googlebot"],
	[/bingbot/i, "Bingbot"],
	[/Applebot/i, "Applebot"],
	[/meta-externalagent|meta-externalfetcher|facebookexternalhit/i, "Meta"],
	[/Amazonbot/i, "Amazonbot"],
	[/Bytespider/i, "Bytespider (TikTok)"],
	[/CCBot/i, "CCBot (Common Crawl)"],
	[/DuckAssistBot|DuckDuckBot/i, "DuckDuckGo"],
	[/YandexBot/i, "YandexBot"],
	[/Baiduspider/i, "Baiduspider"],
	[/MistralAI-User/i, "Mistral"],
	[/cohere-ai|cohere-training/i, "Cohere"],
	[/AhrefsBot|SemrushBot|MJ12bot|DotBot/i, "SEO tool crawler"],
];

const SKIP_EXT = /\.(js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm|mp3|wav|json)$/i;
const ENDPOINT = process.env.WAVSITE_INGEST_URL || "http://wavsite-analytics.railway.internal:8080/ingest/crawl";
const ENABLED = process.env.NODE_ENV === "production" && !!process.env.RAILWAY_ENVIRONMENT && process.env.WAVSITE_CRAWL_LOG !== "off";

let buffer: { host: string; path: string; bot: string; status: number; at: string }[] = [];
let timer: NodeJS.Timeout | null = null;

function flush() {
	timer = null;
	const batch = buffer.splice(0, buffer.length);
	if (!batch.length) return;
	fetch(ENDPOINT, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ hits: batch }),
		signal: AbortSignal.timeout(5000),
	}).catch(() => {
		/* analytics is best-effort */
	});
}

export function crawlerLog(req: Request, res: Response, next: NextFunction) {
	if (!ENABLED || req.method !== "GET") return next();
	const ua = req.get("user-agent") || "";
	const match = BOTS.find(([re]) => re.test(ua));
	if (!match || SKIP_EXT.test(req.path)) return next();
	res.on("finish", () => {
		buffer.push({
			host: (req.hostname || "").replace(/^www\./, ""),
			path: req.path.slice(0, 300),
			bot: match[1],
			status: res.statusCode,
			at: new Date().toISOString(),
		});
		if (buffer.length >= 50) flush();
		else if (!timer) timer = setTimeout(flush, 10_000);
	});
	next();
}
