/**
 * Contact and campaign-brief form handler (/contact-us). Emails each
 * submission through src/server/email.ts (SMTP settings in Railway).
 * Replaces GoDaddy's Inbox forwarding, which stops working once the Airo
 * subscription ends.
 *
 * Browser payload (unchanged from the Airo export):
 *   { conversation: { messages_attributes: [{ body }], data: { Label: value } },
 *     user: { email, name }, _gotcha? }
 */
import type { Request, Response } from "express";
import { sendEmail } from "@/server/email";

const RECIPIENT = process.env.LEADS_TO || "inquire@wav.global";
const FORMS = new Set(["demo-request"]);
const MAX = 5000;

// 5 submissions per minute per visitor (in memory; resets on restart).
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const buckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	for (const [key, b] of buckets) if (now > b.resetAt) buckets.delete(key);
	const bucket = buckets.get(ip);
	if (!bucket) {
		buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
		return false;
	}
	if (bucket.count >= RATE_LIMIT) return true;
	bucket.count++;
	return false;
}

function clean(value: unknown): string {
	if (typeof value !== "string") return "";
	return value.replace(/\r/g, "").trim().slice(0, MAX);
}

/** Single-line values only, so a visitor cannot inject extra email headers. */
function oneLine(value: string): string {
	return value.replace(/\n+/g, " ").slice(0, 200);
}

export default async function handler(req: Request, res: Response): Promise<void> {
	const formName = String(req.params.formName ?? "");
	if (!FORMS.has(formName)) {
		res.status(404).json({ success: false, error: "Unknown form" });
		return;
	}

	const body = (req.body ?? {}) as Record<string, any>;

	// Hidden field people never fill in but spam bots do: accept quietly, send nothing.
	if (typeof body._gotcha === "string" && body._gotcha.trim()) {
		res.status(200).json({ success: true });
		return;
	}

	const name = clean(body.user?.name);
	const email = clean(body.user?.email);
	if (!email) {
		res.status(400).json({ success: false, error: "Please enter your email address." });
		return;
	}

	const cf = req.headers["cf-connecting-ip"];
	const ip = (typeof cf === "string" && cf.trim()) || req.ip || "unknown";
	if (isRateLimited(ip)) {
		res.status(429).json({ success: false, error: "Too many requests. Please wait a minute and try again." });
		return;
	}

	const data = body.conversation?.data;
	let title = "Website inquiry";
	const lines: string[] = [`Name:\n${name}\n`, `Email:\n${email}\n`];
	if (data && typeof data === "object") {
		const t = clean(data.__gd_contact_form_title);
		if (t) title = oneLine(t);
		for (const [label, value] of Object.entries(data)) {
			if (label.startsWith("__")) continue;
			const v = clean(value);
			if (v) lines.push(`${clean(label).slice(0, 80) || "Field"}:\n${v}\n`);
		}
	}
	const message = clean(body.conversation?.messages_attributes?.[0]?.body);
	if (message) lines.push(`Message:\n${message}\n`);

	try {
		await sendEmail({
			to: RECIPIENT,
			replyTo: oneLine(email),
			subject: `[WAVHub website] ${title} — ${oneLine(name || "Website visitor")}`,
			text: `${lines.join("\n")}\nReceived: ${new Date().toISOString()}\n`,
			fromName: "WAVHub Website",
		});
		res.status(200).json({ success: true });
	} catch (err) {
		console.error("contact.email.failed", {
			form: formName,
			error: err instanceof Error ? err.message : "unknown",
		});
		res.status(503).json({ success: false, error: "not-sent" });
	}
}
